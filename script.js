document.getElementById('getData').addEventListener('click', async () => {
  const state = document.getElementById('state').value;
  const output = document.getElementById('output');

  if (!state) {
    alert("Please select a state!");
    return;
  }

  output.textContent = "Fetching data... Please wait ";

  try {
    const apiUrl =' https://api.data.gov.in/resource/579b064b-06c2-2b00-e053-040011006f01?api-key=579b464db66ec23bdd0000010bcde5d24d044138422e5611834e405d&format=json&filters[state_name]=${state}';

    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error(HTTP error! Status:${response.status});
    }

    const data = await response.json();
    console.log("Fetched Data:",data);

    if (data.records && data.records.length > 0) {
      output.textContent = JSON.stringify(data.records.slice(0, 5), null, 2);
    } else {
      output.textContent = "No data found for this state ";
    }

  } catch (error) {
    console.error("Error fetching data:", error);
    output.textContent = "Error fetching data. Please try again.";
  }
});