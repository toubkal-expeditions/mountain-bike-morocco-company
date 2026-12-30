type BookingFields = {
  name: string;
  email: string;
  departureDate: string;
  cyclingType: string;
  groupSize: string;
  destination: string;
  tour: string;
  message: string;
};

// Escape every customer-supplied value before using it in an HTML email.
function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[character] || character));
}

const labelStyle = "font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:bold;letter-spacing:1.4px;text-transform:uppercase;line-height:1.5;color:#785942;";
const valueStyle = "font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#203b30;overflow-wrap:anywhere;word-break:break-word;";

function detail(label: string, value: string, link?: string): string {
  const content = link
    ? `<a href="${escapeHtml(link)}" style="color:#244e3d;text-decoration:underline;">${escapeHtml(value)}</a>`
    : escapeHtml(value);
  return `<tr><td style="padding:13px 0;border-bottom:1px solid #e5dfd5;"><div style="${labelStyle}">${label}</div><div style="${valueStyle}">${content}</div></td></tr>`;
}

/** Administrator notification only. No external images, scripts or web fonts. */
export function bookingEnquiryHtml(fields: BookingFields): string {
  const tour = escapeHtml(fields.tour || "Custom itinerary");
  const rider = escapeHtml(fields.name);
  const message = escapeHtml(fields.message).replace(/\r\n|\r|\n/g, "<br>");
  const reply = "mailto:" + encodeURIComponent(fields.email).replace(/%40/g, "@");
  const date = fields.departureDate
    ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(fields.departureDate + "T00:00:00Z"))
    : "Flexible";
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>New booking enquiry | Mountain Bike Morocco</title></head>
<body style="margin:0;padding:0;background-color:#f1eee7;color:#203b30;font-family:Arial,Helvetica,sans-serif;-webkit-text-size-adjust:100%;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#f1eee7" style="width:100%;background-color:#f1eee7;">
    <tr><td align="center" style="padding:24px 10px;">
      <!--[if mso]><table role="presentation" width="620" cellspacing="0" cellpadding="0" border="0"><tr><td><![endif]-->
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#ffffff" style="width:100%;max-width:620px;background-color:#ffffff;border:1px solid #e0dbd2;border-radius:14px;overflow:hidden;">
        <tr><td bgcolor="#183a2d" style="background-color:#183a2d;padding:26px 28px;border-bottom:5px solid #b75a32;color:#ffffff;">
          <div style="font-size:17px;line-height:1.4;font-weight:bold;letter-spacing:2px;color:#ffffff;">MOUNTAIN BIKE <span style="color:#e3b88b;">MOROCCO</span></div>
          <div style="margin-top:7px;font-size:12px;line-height:1.4;color:#dce6dc;">Private cycling journeys in Morocco</div>
        </td></tr>
        <tr><td style="padding:30px 28px 24px;background-color:#fcfaf6;">
          <div style="font-size:11px;font-weight:bold;letter-spacing:2px;line-height:1.5;color:#a54b29;">NEW BOOKING ENQUIRY</div>
          <h1 style="margin:12px 0 10px;font-family:Georgia,'Times New Roman',serif;font-size:30px;font-weight:normal;line-height:1.2;color:#183a2d;overflow-wrap:anywhere;word-break:break-word;">${tour}</h1>
          <p style="margin:0;font-size:15px;line-height:1.6;color:#53665b;">${rider} has requested information about a cycling trip.</p>
        </td></tr>
        <tr><td style="padding:24px 28px 8px;">
          <h2 style="margin:0 0 4px;font-family:Georgia,'Times New Roman',serif;font-size:23px;line-height:1.3;font-weight:normal;color:#183a2d;">Rider details</h2>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
            ${detail("Name", fields.name)}
            ${detail("Email", fields.email, reply)}
          </table>
        </td></tr>
        <tr><td style="padding:20px 28px 8px;">
          <h2 style="margin:0 0 4px;font-family:Georgia,'Times New Roman',serif;font-size:23px;line-height:1.3;font-weight:normal;color:#183a2d;">Trip details</h2>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
            ${detail("Departure date", date)}
            ${detail("Cycling style", fields.cyclingType)}
            ${detail("Group size", fields.groupSize || "To confirm")}
            ${detail("Destination", fields.destination || "Open to ideas")}
          </table>
        </td></tr>
        <tr><td style="padding:22px 28px 0;">
          <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#f8f1e7" style="background-color:#f8f1e7;border-left:4px solid #b75a32;border-radius:6px;">
            <tr><td style="padding:18px;">
              <h2 style="margin:0 0 10px;font-family:Georgia,'Times New Roman',serif;font-size:21px;line-height:1.3;font-weight:normal;color:#183a2d;">Message from the rider</h2>
              <div style="font-size:16px;line-height:1.7;color:#34463b;overflow-wrap:anywhere;word-break:break-word;">${message}</div>
            </td></tr>
          </table>
        </td></tr>
        <tr><td style="padding:24px 28px 30px;">
          <table role="presentation" border="0" cellspacing="0" cellpadding="0">
            <tr><td bgcolor="#b0522c" style="background-color:#b0522c;border-radius:7px;mso-padding-alt:15px 24px;">
              <a href="${escapeHtml(reply)}" style="display:inline-block;padding:15px 24px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.4;font-weight:bold;text-decoration:none;color:#ffffff;mso-padding-alt:0;">Reply to rider &#8594;</a>
            </td></tr>
          </table>
          <p style="font-size:12px;line-height:1.5;color:#69776d;margin:12px 0 0;">You can also reply directly to this email.</p>
        </td></tr>
        <tr><td bgcolor="#183a2d" style="background-color:#183a2d;color:#ffffff;padding:20px 28px;">
          <div style="font-size:13px;font-weight:bold;color:#ffffff;">Mountain Bike Morocco</div>
          <div style="font-size:12px;line-height:1.6;color:#e0e8df;margin-top:5px;">Website booking enquiry &middot; <a href="https://mountain-bike-morocco.com/" style="color:#e3b88b;text-decoration:underline;">mountain-bike-morocco.com</a></div>
        </td></tr>
      </table>
      <!--[if mso]></td></tr></table><![endif]-->
    </td></tr>
  </table>
</body>
</html>`;
}
