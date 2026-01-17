export const getAllUserData = async (conversation_id) => {
  try {
    const response = await fetch(`https://api.elevenlabs.io/v1/convai/conversations/${conversation_id}`, {
      headers: {
        "Content-Type": "application/json",
        "xi-api-key": process.env.NEXT_PUBLIC_ELEVEN_LABS_API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`Error ${response.status}: Failed to fetch data`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching ElevenLabs conversations:", error);
    throw error; // or return null / a fallback value
  }
};

export const getAllData = async () => {
  try {
    const response = await fetch("https://api.elevenlabs.io/v1/convai/conversations", {
      headers: {
        "Content-Type": "application/json",
        "xi-api-key": process.env.NEXT_PUBLIC_ELEVEN_LABS_API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`Error ${response.status}: Failed to fetch data`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching ElevenLabs conversations:", error);
    throw error; // or return null / a fallback value
  }
};
