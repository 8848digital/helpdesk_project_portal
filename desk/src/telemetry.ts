interface CaptureOptions {
  data: {
    user?: string;
    [key: string]: string | number | boolean | object;
  };
}

// Frappe v16 removed the bundled PostHog client, and the PostHog plugin was
// never registered here, so events were not being sent on v15 either.
// Kept as a no-op so callers don't need to change on either version.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function capture(_event: string, _options?: CaptureOptions) {}
