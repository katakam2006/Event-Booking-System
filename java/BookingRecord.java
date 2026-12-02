/**
 * Immutable data model representing a booking entry from dataset/bookings.csv.
 */
public class BookingRecord {
    private final int bookingId;
    private final int eventId;
    private final String eventTitle;
    private final String studentName;
    private final String studentEmail;
    private final String status;
    private final String attendanceStatus;
    private final String qrCode;
    private final String bookingDate;

    public BookingRecord(
            int bookingId,
            int eventId,
            String eventTitle,
            String studentName,
            String studentEmail,
            String status,
            String attendanceStatus,
            String qrCode,
            String bookingDate) {
        this.bookingId = bookingId;
        this.eventId = eventId;
        this.eventTitle = eventTitle;
        this.studentName = studentName;
        this.studentEmail = studentEmail;
        this.status = status;
        this.attendanceStatus = attendanceStatus;
        this.qrCode = qrCode;
        this.bookingDate = bookingDate;
    }

    public int getBookingId() { return bookingId; }
    public int getEventId() { return eventId; }
    public String getEventTitle() { return eventTitle; }
    public String getStudentName() { return studentName; }
    public String getStudentEmail() { return studentEmail; }
    public String getStatus() { return status; }
    public String getAttendanceStatus() { return attendanceStatus; }
    public String getQrCode() { return qrCode; }
    public String getBookingDate() { return bookingDate; }
}
