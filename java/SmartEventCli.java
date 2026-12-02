import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.Duration;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Smart Event Booking System - Java CLI & API Companion Utility.
 * Summarizes event capacities, bookings, and attendance from dataset CSVs
 * and checks live backend API health when available.
 */
public class SmartEventCli {
    private static final String DEFAULT_API_BASE = "http://localhost:5000";

    public static void main(String[] args) {
        Path datasetDir = resolveDatasetDir();
        Path eventsCsv = datasetDir.resolve("events.csv");
        Path bookingsCsv = datasetDir.resolve("bookings.csv");

        try {
            List<EventRecord> events = loadEvents(eventsCsv);
            List<BookingRecord> bookings = loadBookings(bookingsCsv);

            printSummary(events, bookings);

            if (args.length > 0 && "--api".equalsIgnoreCase(args[0])) {
                checkBackendHealth(DEFAULT_API_BASE);
            }
        } catch (IOException ex) {
            System.err.println("Failed to read dataset files: " + ex.getMessage());
            System.exit(1);
        }
    }

    private static Path resolveDatasetDir() {
        Path direct = Paths.get("dataset");
        if (Files.isDirectory(direct)) {
            return direct;
        }
        Path parent = Paths.get("..", "dataset");
        if (Files.isDirectory(parent)) {
            return parent;
        }
        return direct;
    }

    private static List<EventRecord> loadEvents(Path csvPath) throws IOException {
        List<String> lines = Files.readAllLines(csvPath, StandardCharsets.UTF_8);
        List<EventRecord> events = new ArrayList<>();
        for (int i = 1; i < lines.size(); i++) {
            String line = lines.get(i).trim();
            if (line.isEmpty()) continue;
            List<String> cols = parseCsvLine(line);
            if (cols.size() < 11) continue;
            events.add(new EventRecord(
                    Integer.parseInt(cols.get(0)),
                    cols.get(1),
                    cols.get(2),
                    cols.get(3),
                    cols.get(4),
                    cols.get(5),
                    cols.get(6),
                    Integer.parseInt(cols.get(7)),
                    Integer.parseInt(cols.get(8)),
                    Double.parseDouble(cols.get(9)),
                    cols.get(10)
            ));
        }
        return events;
    }

    private static List<BookingRecord> loadBookings(Path csvPath) throws IOException {
        List<String> lines = Files.readAllLines(csvPath, StandardCharsets.UTF_8);
        List<BookingRecord> bookings = new ArrayList<>();
        for (int i = 1; i < lines.size(); i++) {
            String line = lines.get(i).trim();
            if (line.isEmpty()) continue;
            List<String> cols = parseCsvLine(line);
            if (cols.size() < 9) continue;
            bookings.add(new BookingRecord(
                    Integer.parseInt(cols.get(0)),
                    Integer.parseInt(cols.get(1)),
                    cols.get(2),
                    cols.get(3),
                    cols.get(4),
                    cols.get(5),
                    cols.get(6),
                    cols.get(7),
                    cols.get(8)
            ));
        }
        return bookings;
    }

    private static List<String> parseCsvLine(String line) {
        List<String> fields = new ArrayList<>();
        StringBuilder current = new StringBuilder();
        boolean inQuotes = false;

        for (int i = 0; i < line.length(); i++) {
            char ch = line.charAt(i);
            if (ch == '"') {
                if (inQuotes && i + 1 < line.length() && line.charAt(i + 1) == '"') {
                    current.append('"');
                    i++;
                } else {
                    inQuotes = !inQuotes;
                }
            } else if (ch == ',' && !inQuotes) {
                fields.add(current.toString().trim());
                current.setLength(0);
            } else {
                current.append(ch);
            }
        }
        fields.add(current.toString().trim());
        return fields;
    }

    private static void printSummary(List<EventRecord> events, List<BookingRecord> bookings) {
        Map<Integer, Integer> activeByEvent = new HashMap<>();
        int totalBooked = 0;
        int totalAttended = 0;

        for (BookingRecord booking : bookings) {
            if ("booked".equalsIgnoreCase(booking.getStatus())) {
                totalBooked++;
                activeByEvent.merge(booking.getEventId(), 1, Integer::sum);
            }
            if ("Attended".equalsIgnoreCase(booking.getAttendanceStatus())) {
                totalAttended++;
            }
        }

        System.out.println("=== Smart Event Booking System (Java CLI Summary) ===");
        System.out.printf("Total Events: %d | Total Bookings: %d (Active: %d, Attended: %d)%n%n",
                events.size(), bookings.size(), totalBooked, totalAttended);

        for (EventRecord ev : events) {
            int booked = activeByEvent.getOrDefault(ev.getEventId(), 0);
            int remaining = Math.max(0, ev.getTotalSeats() - booked);
            System.out.printf("#%-2d %-38s | %-11s | %s %s | Seats Left: %d/%d%n",
                    ev.getEventId(), ev.getTitle(), ev.getTag(),
                    ev.getDate(), ev.getTime(), remaining, ev.getTotalSeats());
        }
    }

    private static void checkBackendHealth(String baseUrl) {
        HttpClient client = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(3))
                .build();
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(baseUrl + "/api/health"))
                .timeout(Duration.ofSeconds(3))
                .GET()
                .build();

        try {
            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
            System.out.printf("%nBackend API (%s/api/health) -> HTTP %d: %s%n",
                    baseUrl, response.statusCode(), response.body());
        } catch (Exception ex) {
            System.out.printf("%nBackend API (%s) unreachable: %s%n", baseUrl, ex.getMessage());
        }
    }
}
