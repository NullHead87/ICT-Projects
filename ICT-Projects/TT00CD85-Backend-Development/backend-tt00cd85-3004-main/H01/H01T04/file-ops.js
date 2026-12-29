import fs from "fs/promises";

async function handleFileOperations() {
  try {
    const now = new Date();

    const content =
      "Name: Kari Jänkälä\n" +
      "Date: " + now.toLocaleDateString() + "\n" +
      "Time: " + now.toLocaleTimeString();

    await fs.writeFile("output.txt", content);

    const fileContent = await fs.readFile("output.txt", "utf8");

    console.log("File content:");
    console.log(fileContent);
  } catch (error) {
    console.log("Error:", error.message);
  }
}

await handleFileOperations();