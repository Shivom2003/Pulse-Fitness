import Vapi from "@vapi-ai/web";

// export const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_API_KEY!);
if (!process.env.NEXT_PUBLIC_VAPI_API_KEY) {
  console.warn(
    "VAPI public key missing. Set NEXT_PUBLIC_VAPI_API_KEY in .env.local"
  );
}
export const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_API_KEY!);
