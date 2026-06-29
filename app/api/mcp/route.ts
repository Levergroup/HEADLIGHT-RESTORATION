import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { services } from "@/lib/data/services";
import { cities } from "@/lib/data/cities";
import { faqs } from "@/lib/data/faqs";
import { BUSINESS_NAME, SITE_URL } from "@/lib/constants";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const TOOLS = [
  {
    name: "get_services",
    description: "List all headlight restoration services offered, with pricing and features.",
    parameters: {},
  },
  {
    name: "get_pricing",
    description: "Get starting pricing for headlight restoration and add-on services.",
    parameters: {},
  },
  {
    name: "get_locations",
    description: "List all Connecticut cities and towns served by this mobile business.",
    parameters: {},
  },
  {
    name: "get_faqs",
    description: "Get frequently asked questions and answers about headlight restoration.",
    parameters: {},
  },
  {
    name: "submit_quote_request",
    description: "Submit a free quote request on behalf of a customer.",
    parameters: {
      name: "string (required)",
      phone: "string (required)",
      email: "string (required)",
      vehicle: "string (optional) - vehicle year/make/model",
      cityOrZip: "string (optional)",
    },
  },
] as const;

const manifest = {
  name: BUSINESS_NAME,
  description:
    "Mobile headlight restoration service serving all of Connecticut. Use these tools to look up services, pricing, service areas, FAQs, or submit a quote request on behalf of a user.",
  version: "1.0.0",
  url: `${SITE_URL}/api/mcp`,
  tools: TOOLS,
};

export async function GET() {
  return NextResponse.json(manifest, { headers: CORS_HEADERS });
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

const quoteRequestSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email(),
  vehicle: z.string().optional(),
  cityOrZip: z.string().optional(),
});

const toolCallSchema = z.object({
  tool: z.string(),
  arguments: z.record(z.unknown()).optional().default({}),
});

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const parsedCall = toolCallSchema.safeParse(body);
  if (!parsedCall.success) {
    return NextResponse.json(
      { error: "Expected { tool: string, arguments?: object }" },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const { tool, arguments: args } = parsedCall.data;

  switch (tool) {
    case "get_services":
      return NextResponse.json({ result: services }, { headers: CORS_HEADERS });

    case "get_pricing":
      return NextResponse.json(
        {
          result: services.map((s) => ({ name: s.name, startingPrice: s.startingPrice })),
        },
        { headers: CORS_HEADERS }
      );

    case "get_locations":
      return NextResponse.json(
        { result: cities.map((c) => ({ name: c.name, slug: c.slug, county: c.county })) },
        { headers: CORS_HEADERS }
      );

    case "get_faqs":
      return NextResponse.json({ result: faqs }, { headers: CORS_HEADERS });

    case "submit_quote_request": {
      const parsedArgs = quoteRequestSchema.safeParse(args);
      if (!parsedArgs.success) {
        return NextResponse.json(
          { error: "Invalid arguments for submit_quote_request", issues: parsedArgs.error.flatten() },
          { status: 400, headers: CORS_HEADERS }
        );
      }
      // TODO: Wire this up to a real email/CRM/SMS integration (e.g. Resend, SendGrid, Twilio).
      console.log("MCP quote request received:", parsedArgs.data);
      return NextResponse.json(
        {
          result: {
            status: "received",
            message: "Quote request received. Our team will follow up by phone or text shortly.",
          },
        },
        { headers: CORS_HEADERS }
      );
    }

    default:
      return NextResponse.json(
        { error: `Unknown tool: ${tool}`, availableTools: TOOLS.map((t) => t.name) },
        { status: 400, headers: CORS_HEADERS }
      );
  }
}
