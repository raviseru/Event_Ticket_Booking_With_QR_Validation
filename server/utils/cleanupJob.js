const cron = require("node-cron");
const Event = require("../models/Event");
const Ticket = require("../models/Ticket");

// Run every day at midnight (00:00)
cron.schedule("0 0 * * *", async () => {
  try {
    console.log("[CRON] Running daily ticket cleanup job...");
    
    // Find all events
    const allEvents = await Event.find({});
    
    // Get today's timestamp (start of day)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const pastEventIds = [];

    allEvents.forEach(event => {
      // Event dates are usually strings like "2023-10-15"
      const eventDate = new Date(event.date);
      // If the event date is less than today, it has passed
      if (eventDate < today) {
        pastEventIds.push(event._id);
      }
    });

    if (pastEventIds.length > 0) {
      console.log(`[CRON] Found ${pastEventIds.length} past events. Purging related tickets...`);
      
      const result = await Ticket.deleteMany({ 
        eventId: { $in: pastEventIds },
        isUsed: false,
        status: "valid"
      });
      
      console.log(`[CRON] Successfully deleted ${result.deletedCount} old tickets.`);
    } else {
      console.log("[CRON] No past events found. No tickets to clear.");
    }
  } catch (error) {
    console.error("[CRON ERROR] Failed to run ticket cleanup job:", error);
  }
});

console.log("[CRON] Daily ticket cleanup job initialized.");
