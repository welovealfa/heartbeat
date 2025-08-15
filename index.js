const queueUrl = process.env.QUEUE_URL;

async function repeatEveryThreeSeconds() {
  try {
    const response = await fetch(`${queueUrl}/count`);
    const { queuedCount } = await response.json();

    if (queuedCount > 0) {
      await fetch(`${queueUrl}/process`, { method: "GET" });
    }
  } catch (err) {
    console.error("Error processing queue:", err);
  } finally {
    setTimeout(repeatEveryThreeSeconds, 3000);
  }
}

repeatEveryThreeSeconds();