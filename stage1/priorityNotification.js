const PRIORITY_WEIGHT = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

function getPriorityScore(notification) {
  return PRIORITY_WEIGHT[notification.Type] || 0;
}

const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzbTY3MTg4NThAZ21haWwuY29tIiwiZXhwIjoxNzgwNDc4NzI0LCJpYXQiOjE3ODA0Nzc4MjQsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJmMDMxZmU3MS1mY2IzLTQzODMtYjkxMS0xMjM4YjEzNmVjYzAiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJzaGl2YW0gbWlzaHJhIiwic3ViIjoiOThjOGM0ZDMtYjcyMS00MDk1LTk0MDMtYjFmYmM3OThmMzRiIn0sImVtYWlsIjoic202NzE4ODU4QGdtYWlsLmNvbSIsIm5hbWUiOiJzaGl2YW0gbWlzaHJhIiwicm9sbE5vIjoiMjMzODUzOSIsImFjY2Vzc0NvZGUiOiJud3dzS3giLCJjbGllbnRJRCI6Ijk4YzhjNGQzLWI3MjEtNDA5NS05NDAzLWIxZmJjNzk4ZjM0YiIsImNsaWVudFNlY3JldCI6InZSR2hhanZITXRwUktYQmYifQ.GAdMp5xUJ0ayq_hLTxwQnTKDedvcyvUZLc5HgedZ5e4";
export async function getTopNotifications() {
  try {
    const response = await fetch(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      },
    );

    const responseData = await response.json();
    const notifications = responseData.notifications || responseData;

    const topNotifications = notifications
    .sort((a, b) => {
      const weightDiff = getPriorityScore(b) - getPriorityScore(a);
      
      if (weightDiff !== 0) return weightDiff;
      
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, 10);
    console.log(topNotifications);
  } catch (error) {
    console.error(
      "Error fetching notifications:",
      error.response?.data || error.message,
    );
  }
}

getTopNotifications();
