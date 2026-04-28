import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(
  _req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const { data, error } = await supabase
    .from("post_likes")
    .select("count")
    .eq("slug", params.slug)
    .single();

  if (error && error.code !== "PGRST116") {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ count: data?.count ?? 0 });
}

export async function POST(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const body = await req.json();
  const action = body.action === "unlike" ? "unlike" : "like";

  const fn = action === "like" ? "increment_like" : "decrement_like";
  const { error } = await supabase.rpc(fn, { post_slug: params.slug });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const { data } = await supabase
    .from("post_likes")
    .select("count")
    .eq("slug", params.slug)
    .single();

  return NextResponse.json({ count: data?.count ?? 0 });
}
