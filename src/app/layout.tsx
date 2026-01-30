'use client'
import { Provider } from 'react-redux'
import { store } from '@/store/store'
import Header from '@/components/pages/Header'
import './globals.css'

type Props = {
  children: React.ReactNode
}

export default function ReduxProvider({ children }: Props) {
  return (
    <html >
      <body>
      <Provider store={store}>
        <Header />
        {children}
      </Provider>
      </body>
    </html>
  )
}
