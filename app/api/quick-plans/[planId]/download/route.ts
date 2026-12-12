import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { verifyQuickPlanPurchase } from '@/lib/quick-plans'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ planId: string }> },
) {
  const { planId } = await params
  const url = new URL(request.url)
  const purchase = await verifyQuickPlanPurchase(url.searchParams.get('session_id'), planId)

  if (!purchase) {
    return new Response('A completed purchase is required to access this plan.', {
      status: 403,
      headers: {
        'Cache-Control': 'private, no-store, max-age=0',
        'Content-Type': 'text/plain; charset=utf-8',
      },
    })
  }

  try {
    const filePath = path.join(process.cwd(), 'private', 'quick-plans', purchase.fileName)
    const pdf = await readFile(filePath)
    const download = url.searchParams.get('download') === '1'

    return new Response(pdf, {
      headers: {
        'Cache-Control': 'private, no-store, max-age=0',
        'Content-Disposition': `${download ? 'attachment' : 'inline'}; filename="${purchase.fileName}"`,
        'Content-Length': String(pdf.byteLength),
        'Content-Type': 'application/pdf',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch {
    return new Response('This plan file is unavailable right now.', {
      status: 404,
      headers: {
        'Cache-Control': 'private, no-store, max-age=0',
        'Content-Type': 'text/plain; charset=utf-8',
      },
    })
  }
}
