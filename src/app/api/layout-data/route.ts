import { NextResponse } from "next/server";

const footerLink = [
    {
        title: "View Templates",
        link: "/templates"
    }
]


export const GET = async () => {
  return NextResponse.json({
    footerLink
  });
};