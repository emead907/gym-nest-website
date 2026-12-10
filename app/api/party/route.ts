import { NextResponse, type NextRequest } from "next/server";
import { s, sendToHub, sendToZapier } from "../../lib/hub";
import { GYM, PARTY } from "../../lib/site";

/** Birthday party requests → the Hub's Nampa party board, and emailed to the front desk through Zapier. */
export async function POST(req: NextRequest) {
  const data = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!data) return NextResponse.json({ error: "Bad request" }, { status: 400 });
  if (s(data.website)) return NextResponse.json({ ok: true }); // honeypot: a bot
  if (!s(data.parent) || (!s(data.email) && !s(data.phone))) {
    return NextResponse.json({ error: "Please add your name and how to reach you." }, { status: 422 });
  }
  const date = s(data.partyDate, 20);
  if (PARTY.blockedDates.includes(date)) return NextResponse.json({ error: "That date is booked." }, { status: 422 });

  const hubPayload = {
    kind: "party",
    id: `web-party-${Date.now()}`,
    parent: s(data.parent),
    email: s(data.email),
    phone: s(data.phone),
    child: s(data.child),
    child_age: s(data.childAge),
    party_date: date,
    time_slot: s(data.timeSlot),
    num_children: s(data.numChildren),
    theme: s(data.theme),
    comments: s(data.comments, 1000),
  };

  // Also email the front desk (Zapier), so a party request is never missed.
  const when = [date, s(data.timeSlot)].filter(Boolean).join(", ");
  const summary = [
    `Parent: ${hubPayload.parent}`,
    hubPayload.email && `Email: ${hubPayload.email}`,
    hubPayload.phone && `Phone: ${hubPayload.phone}`,
    hubPayload.child && `Birthday child: ${hubPayload.child}${hubPayload.child_age ? ` (turning ${hubPayload.child_age})` : ""}`,
    when && `Date: ${when}`,
    hubPayload.num_children && `Number of kids: ${hubPayload.num_children}`,
    hubPayload.theme && `Color / theme: ${hubPayload.theme}`,
    hubPayload.comments && `\nComments: ${hubPayload.comments}`,
  ].filter(Boolean).join("\n");

  const [hub, zap] = await Promise.all([
    sendToHub(hubPayload),
    sendToZapier({
      kind: "party",
      subject: `Birthday party request: ${hubPayload.child || hubPayload.parent}${when ? `, ${when}` : ""}`,
      summary,
      email: hubPayload.email,
      phone: hubPayload.phone,
      location: GYM.name,
      gymEmail: GYM.notifyEmail,
      submittedAt: new Date().toISOString(),
    }),
  ]);
  return hub.ok || zap ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Could not send" }, { status: 502 });
}
