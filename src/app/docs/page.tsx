import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const healthResponse = `{ "status": "healthy" }`;

const sortTicketRequest = `{
  "ticket_id": "T-001",
  "channel": "app",
  "locale": "en",
  "message": "I sent 5000 taka to a wrong number this morning, please help me get it back"
}`;

const sortTicketResponse = `{
  "ticket_id": "T-001",
  "case_type": "wrong_transfer",
  "severity": "high",
  "department": "dispute_resolution",
  "agent_summary": "Customer reports sending 5000 BDT to an incorrect recipient and requests recovery assistance.",
  "human_review_required": true,
  "confidence": 0.91
}`;

const curlHealth = `curl -X GET http://localhost:3000/api/health`;

const curlSortTicket = `curl -X POST http://localhost:3000/api/sort-ticket \\
  -H "Content-Type: application/json" \\
  -d '{
    "ticket_id": "T-001",
    "channel": "app",
    "locale": "en",
    "message": "I sent 5000 taka to a wrong number this morning, please help me get it back"
  }'`;

const tsExample = `const response = await fetch("/api/sort-ticket", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    ticket_id: "T-001",
    channel: "app",
    locale: "en",
    message: "I sent 5000 taka to a wrong number this morning, please help me get it back",
  }),
});

const data: SortTicketResponse = await response.json();`;

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">API Documentation</h1>
        <p className="mt-2 text-muted-foreground">
          REST endpoints for health checks and automated ticket classification.
        </p>
      </div>

      <Card className="mb-8 border-border/60">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Badge variant="secondary">GET</Badge>
            <CardTitle className="text-lg font-mono">/api/health</CardTitle>
          </div>
          <CardDescription>Check API availability.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="mb-2 text-sm font-medium">Response</p>
            <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-4 text-xs">
              <code>{healthResponse}</code>
            </pre>
          </div>
          <Tabs defaultValue="curl">
            <TabsList>
              <TabsTrigger value="curl">cURL</TabsTrigger>
            </TabsList>
            <TabsContent value="curl">
              <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-4 text-xs">
                <code>{curlHealth}</code>
              </pre>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="mb-8 border-border/60">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Badge>POST</Badge>
            <CardTitle className="text-lg font-mono">/api/sort-ticket</CardTitle>
          </div>
          <CardDescription>
            Classify a customer support ticket using Groq AI with rule-based fallback.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <p className="mb-2 text-sm font-medium">Request Schema</p>
            <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-4 text-xs leading-relaxed">
              <code>{`{
  ticket_id: string;          // required
  message: string;            // required
  channel?: "app" | "sms" | "call_center" | "merchant_portal";  // default: "app"
  locale?: "en" | "bn" | "mixed";                                 // default: "en"
}`}</code>
            </pre>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">Response Schema</p>
            <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-4 text-xs leading-relaxed">
              <code>{`{
  ticket_id: string;
  case_type: "wrong_transfer" | "payment_failed" | "refund_request"
           | "phishing_or_social_engineering" | "other";
  severity: "critical" | "high" | "medium" | "low";
  department: "dispute_resolution" | "payments_ops"
            | "customer_support" | "fraud_risk";
  agent_summary: string;
  human_review_required: boolean;
  confidence: number;  // 0.0 – 1.0
}`}</code>
            </pre>
          </div>

          <Separator />

          <div>
            <p className="mb-2 text-sm font-medium">Sample Request</p>
            <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-4 text-xs">
              <code>{sortTicketRequest}</code>
            </pre>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">Sample Response</p>
            <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-4 text-xs">
              <code>{sortTicketResponse}</code>
            </pre>
          </div>

          <Tabs defaultValue="curl">
            <TabsList>
              <TabsTrigger value="curl">cURL</TabsTrigger>
              <TabsTrigger value="typescript">TypeScript</TabsTrigger>
            </TabsList>
            <TabsContent value="curl">
              <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-4 text-xs">
                <code>{curlSortTicket}</code>
              </pre>
            </TabsContent>
            <TabsContent value="typescript">
              <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-4 text-xs">
                <code>{tsExample}</code>
              </pre>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="border-border/60">
        <CardHeader>
          <CardTitle>HTTP Status Codes</CardTitle>
          <CardDescription>Error responses never include stack traces.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex gap-4">
              <Badge variant="outline">200</Badge>
              <span>Successful classification</span>
            </div>
            <div className="flex gap-4">
              <Badge variant="outline">400</Badge>
              <span>Invalid request body or missing required fields</span>
            </div>
            <div className="flex gap-4">
              <Badge variant="outline">422</Badge>
              <span>Validation error (invalid enum values)</span>
            </div>
            <div className="flex gap-4">
              <Badge variant="outline">429</Badge>
              <span>Rate limit exceeded (20 requests/minute per IP)</span>
            </div>
            <div className="flex gap-4">
              <Badge variant="outline">500</Badge>
              <span>Internal server error</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
