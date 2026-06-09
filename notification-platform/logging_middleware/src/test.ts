import { Log } from "./logger";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhbnNoLjIzYjE1MzEwNjdAYWJlcy5hYy5pbiIsImV4cCI6MTc4MDk4NjgwNiwiaWF0IjoxNzgwOTg1OTA2LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMDY3NTEzZGItZTVlOS00MjliLWIwNmQtN2QxMDZmMTUzNjZmIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYW5zaCBtaXNocmEiLCJzdWIiOiJkYzU3MzAxNS0zNDUxLTQ4NmQtOGRjZi1iNzhmNTE1NTUyMjEifSwiZW1haWwiOiJhbnNoLjIzYjE1MzEwNjdAYWJlcy5hYy5pbiIsIm5hbWUiOiJhbnNoIG1pc2hyYSIsInJvbGxObyI6IjIwMjNiMTUzMTA2NyIsImFjY2Vzc0NvZGUiOiJjWHVxaHQiLCJjbGllbnRJRCI6ImRjNTczMDE1LTM0NTEtNDg2ZC04ZGNmLWI3OGY1MTU1NTIyMSIsImNsaWVudFNlY3JldCI6IkdDVWRGWmZxQlRzdEdIcEQifQ.UlMObF8KpeQW7FtV_vKNo_ifjU_XzS7Uk3FHxXUWz7s";

async function run() {
  const result = await Log(
    "frontend",
    "info",
    "component",
    "logging middleware test",
    TOKEN
  );

  console.log(result);
}

run();