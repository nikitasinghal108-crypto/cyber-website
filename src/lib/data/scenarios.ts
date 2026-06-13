import { SocialScenario } from "@/types";

export const scenarios: SocialScenario[] = [
  {
    id: "it-support",
    title: "Fake IT Support Call",
    type: "Phone",
    description: "You receive a call from someone claiming to be IT support. They say your computer is infected and need remote access to fix it.",
    icon: "Phone",
    options: [
      {
        id: "a",
        text: "Grant remote access — they sound professional",
        correct: false,
        explanation: "Never grant remote access to unsolicited callers. Real IT uses ticketing systems.",
      },
      {
        id: "b",
        text: "Ask for their employee ID and call IT directly",
        correct: true,
        explanation: "Always verify through official channels. Call your known IT helpdesk number.",
      },
      {
        id: "c",
        text: "Share your login credentials to speed things up",
        correct: false,
        explanation: "Never share credentials. Legitimate IT never asks for passwords.",
      },
      {
        id: "d",
        text: "Hang up and report to security team",
        correct: true,
        explanation: "Reporting helps protect colleagues. This is a common vishing attack.",
      },
    ],
  },
  {
    id: "tailgating",
    title: "Tailgating Attempt",
    type: "Physical",
    description: "Someone in a suit follows you through the secure door, carrying coffee and a laptop. They smile and say they're running late for a meeting.",
    icon: "DoorOpen",
    options: [
      {
        id: "a",
        text: "Hold the door — they look like an employee",
        correct: false,
        explanation: "Appearance doesn't verify identity. Tailgating is a major physical security risk.",
      },
      {
        id: "b",
        text: "Ask to see their badge and escort to reception",
        correct: true,
        explanation: "Always verify badge access. Escort unknown visitors to reception.",
      },
      {
        id: "c",
        text: "Ignore them and walk through quickly",
        correct: false,
        explanation: "They may still follow. Address the situation directly.",
      },
      {
        id: "d",
        text: "Let the door close and notify security",
        correct: true,
        explanation: "Preventing unauthorized access and reporting is the right response.",
      },
    ],
  },
  {
    id: "ceo-fraud",
    title: "CEO Fraud Message",
    type: "Email",
    description: "You receive a Slack message from what appears to be the CEO asking you to purchase $500 in gift cards for a client appreciation event, urgently.",
    icon: "MessageSquare",
    options: [
      {
        id: "a",
        text: "Buy the gift cards immediately — it's the CEO",
        correct: false,
        explanation: "Gift card requests are a top BEC indicator. Always verify unusual financial requests.",
      },
      {
        id: "b",
        text: "Verify via phone using the CEO's known number",
        correct: true,
        explanation: "Out-of-band verification prevents CEO fraud. Use known contact methods.",
      },
      {
        id: "c",
        text: "Forward to finance team to handle",
        correct: false,
        explanation: "Forwarding without verification spreads the risk. Verify first.",
      },
      {
        id: "d",
        text: "Report to security and do not purchase",
        correct: true,
        explanation: "Report suspicious executive requests. This is a classic social engineering attack.",
      },
    ],
  },
  {
    id: "qr-code",
    title: "Suspicious QR Code",
    type: "Physical",
    description: "You find a QR code sticker on the office parking meter labeled 'Employee Parking Discount — Scan Here'.",
    icon: "QrCode",
    options: [
      {
        id: "a",
        text: "Scan it — free parking discount sounds great",
        correct: false,
        explanation: "Unknown QR codes can lead to phishing sites or malware downloads.",
      },
      {
        id: "b",
        text: "Report the sticker to facilities/security",
        correct: true,
        explanation: "QR code scams are rising. Report suspicious stickers for investigation.",
      },
      {
        id: "c",
        text: "Scan with a QR scanner app that previews the URL first",
        correct: false,
        explanation: "Even previewing can be risky. Don't scan unknown QR codes.",
      },
      {
        id: "d",
        text: "Remove the sticker and notify IT security",
        correct: true,
        explanation: "Removing the threat and reporting protects everyone in the organization.",
      },
    ],
  },
];
