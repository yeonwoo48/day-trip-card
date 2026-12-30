import type { Metadata } from 'next'
import { GuestbookScreen } from '@/components/guestbook/guestbook-screen'

export const metadata: Metadata = {
  title: '방명록 | 당일치기 코스 카드',
  description: '이름 없이 누구나 한마디 남길 수 있어요.',
}

export default function Page() {
  return <GuestbookScreen />
}
