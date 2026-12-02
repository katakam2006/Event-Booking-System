/**
 * Immutable data model representing an event entry from dataset/events.csv.
 */
public class EventRecord {
    private final int eventId;
    private final String title;
    private final String tag;
    private final String department;
    private final String date;
    private final String time;
    private final String venue;
    private final int maxTeamSize;
    private final int totalSeats;
    private final double rating;
    private final String description;

    public EventRecord(
            int eventId,
            String title,
            String tag,
            String department,
            String date,
            String time,
            String venue,
            int maxTeamSize,
            int totalSeats,
            double rating,
            String description) {
        this.eventId = eventId;
        this.title = title;
        this.tag = tag;
        this.department = department;
        this.date = date;
        this.time = time;
        this.venue = venue;
        this.maxTeamSize = maxTeamSize;
        this.totalSeats = totalSeats;
        this.rating = rating;
        this.description = description;
    }

    public int getEventId() { return eventId; }
    public String getTitle() { return title; }
    public String getTag() { return tag; }
    public String getDepartment() { return department; }
    public String getDate() { return date; }
    public String getTime() { return time; }
    public String getVenue() { return venue; }
    public int getMaxTeamSize() { return maxTeamSize; }
    public int getTotalSeats() { return totalSeats; }
    public double getRating() { return rating; }
    public String getDescription() { return description; }
}
