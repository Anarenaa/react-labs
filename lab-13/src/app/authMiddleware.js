import { redirect } from 'react-router'
import { safeRedirect } from '../shared/utils/safeRedirect.js'
import { getUser } from '../shared/auth/session.js'

// Middleware захищених маршрутів (§4.6).
//
// Middleware маршруту — функція, яку React Router викликає перед тим, як
// показати маршрут: спершу middleware батьківського маршруту, потім
// дочірнього. Вона отримує об'єкт { request, params, context }; адреса, на
// яку йде перехід, — у request.url. Щоб зупинити перехід і відправити
// користувача на іншу адресу, middleware кидає redirect(адреса) з
// 'react-router'. Поточного користувача повертає getUser() з
// '../shared/auth/session.js', безпечну адресу — safeRedirect(to) з
// '../shared/utils/safeRedirect.js'.

// Пропускає далі лише користувача, який увійшов. Гостя відправляє на
// /login?redirectTo=…, де redirectTo — шлях і query адреси, яку він відкривав.
export function requireUser({ request }) {
  if (!getUser()) {
    const url = new URL(request.url)
    const redirectTo = url.pathname + url.search
    const params = new URLSearchParams({ redirectTo })
    throw redirect(`/login?${params.toString()}`)
  }
}
// Пропускає на «Вхід» лише гостя. Користувача, який уже ввійшов, відправляє
// на адресу з redirectTo, пропущену через safeRedirect, а без redirectTo —
// у кабінет: safeRedirect(null) повертає '/account'.
export function guestOnly({ request }) {
  if (getUser()) {
    const url = new URL(request.url)
    const redirectTo = url.searchParams.get('redirectTo')
    const target = safeRedirect(redirectTo)
    throw redirect(target)
  }
}
