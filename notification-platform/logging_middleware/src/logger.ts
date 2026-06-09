import axios from "axios";

export async function Log(
  stack: string,
  level: string,
  packageName: string,
  message: string,
  token: string
) {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package: packageName,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error: any) {
    return {
      error: true,
      message: error.message,
    };
  }
}