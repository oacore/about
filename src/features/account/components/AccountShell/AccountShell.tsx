'use client'

import {
  CheckSquareFilled,
  DownOutlined,
  PlusSquareFilled,
  SettingFilled,
  UserOutlined,
} from '@ant-design/icons'
import classNames from 'classnames'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, type ReactNode } from 'react'

import { ACCOUNT_ROUTES } from '@features/registration/account/routes'
import { signOutOfAccount } from '@services/accounts'

import { useAccountHref } from '../../hooks/useAccountHref'
import { ACCOUNT_AREA_ROUTES } from '../../routes'
import type { Account, WorkspaceContent } from '../../types'
import styles from './AccountShell.module.css'

type AccountShellProps = {
  account: Account
  content: WorkspaceContent
  children: ReactNode
}

type NavItem = {
  key: string
  href: string
  label: string
  icon?: ReactNode
  nested?: boolean
}

const AccountShell = ({ account, content, children }: AccountShellProps) => {
  const pathname = usePathname()
  const withQuery = useAccountHref()
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(true)
  const { appBar, nav, accountTypes } = content

  const serviceItems: NavItem[] = [
    { key: 'api', href: ACCOUNT_AREA_ROUTES.api, label: nav.api, nested: true },
    { key: 'dataset', href: ACCOUNT_AREA_ROUTES.dataset, label: nav.dataset, nested: true },
    { key: 'fastSync', href: ACCOUNT_AREA_ROUTES.fastSync, label: nav.fastSync, nested: true },
  ].filter((item) => account.subscriptions[item.key as keyof Account['subscriptions']])

  const mainItems: NavItem[] = [
    {
      key: 'myServices',
      href: ACCOUNT_AREA_ROUTES.myServices,
      label: nav.myServices,
      icon: <CheckSquareFilled />,
    },
    ...serviceItems,
    {
      key: 'subscribe',
      href: ACCOUNT_AREA_ROUTES.subscribe,
      label: nav.subscribe,
      icon: <PlusSquareFilled />,
    },
  ]

  const handleAccountMenuToggle = () => {
    setIsAccountMenuOpen((isOpen) => !isOpen)
  }

  const handleSignOut = () => {
    signOutOfAccount()
    window.location.replace(ACCOUNT_ROUTES.signIn)
  }

  const renderNavLink = (item: NavItem) => (
    <li key={item.key}>
      <Link
        aria-current={pathname === item.href ? 'page' : undefined}
        className={classNames(styles.navLink, {
          [styles.navLinkActive]: pathname === item.href,
          [styles.navLinkNested]: item.nested,
        })}
        href={withQuery(item.href)}
      >
        {item.icon ? <span className={styles.navIcon}>{item.icon}</span> : null}
        {item.label}
      </Link>
    </li>
  )

  return (
    <div className={styles.shell}>
      <header className={styles.appBar}>
        <Link className={styles.brand} href={withQuery(ACCOUNT_AREA_ROUTES.root)}>
          <Image alt="" height={24} src="/favicon/favicon.svg" unoptimized width={24} />
          <span>{appBar.title}</span>
          <span aria-hidden="true">·</span>
          <span>{accountTypes[account.type]}</span>
        </Link>
        <div className={styles.userMenu}>
          <Link
            aria-label={appBar.settingsLabel}
            className={styles.settingsLink}
            href={withQuery(ACCOUNT_AREA_ROUTES.settings)}
          >
            <SettingFilled />
          </Link>
          <span>{account.name}</span>
          <span aria-hidden="true">|</span>
          <button className={styles.signOut} onClick={handleSignOut} type="button">
            {appBar.signOut}
          </button>
        </div>
      </header>
      <div className={styles.body}>
        <nav aria-label={nav.label} className={styles.sidebar}>
          <ul className={styles.navList}>
            {mainItems.map(renderNavLink)}
            <li>
              <button
                aria-expanded={isAccountMenuOpen}
                className={styles.navLink}
                onClick={handleAccountMenuToggle}
                type="button"
              >
                <span className={styles.navIcon}>
                  <UserOutlined />
                </span>
                {nav.myAccount}
                <DownOutlined
                  className={classNames(styles.chevron, { [styles.chevronOpen]: isAccountMenuOpen })}
                />
              </button>
            </li>
            {isAccountMenuOpen
              ? renderNavLink({
                  key: 'settings',
                  href: ACCOUNT_AREA_ROUTES.settings,
                  label: nav.settings,
                  nested: true,
                })
              : null}
          </ul>
        </nav>
        <main className={styles.main} id="content">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AccountShell
