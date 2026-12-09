import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import oneAccountIcon from '../assets/one-account.svg'
import servicesConnectedIcon from '../assets/services-connected.svg'
import transparentPrivacyIcon from '../assets/transparent-privacy.svg'
import { ACCOUNT_ROUTES } from '../routes'
import styles from '../styles.module.css'
import type { AccountAsideContent, AsideFeatureId } from '../types'

type AccountLayoutProps = {
  aside: AccountAsideContent
  children: ReactNode
  /** Footer link of the orange panel: sign-in pages point to registration and vice versa */
  asideLink?: 'signIn' | 'registration'
}

const FEATURE_ICONS: Record<AsideFeatureId, StaticImageData> = {
  account: oneAccountIcon,
  services: servicesConnectedIcon,
  privacy: transparentPrivacyIcon,
}

const AccountLayout = ({ aside, children, asideLink = 'signIn' }: AccountLayoutProps) => {
  const isSignInLink = asideLink === 'signIn'
  const linkHref = isSignInLink ? ACCOUNT_ROUTES.signIn : ACCOUNT_ROUTES.registration
  const linkText = isSignInLink ? aside.signInPrompt : aside.registerPrompt

  return (
    <div className={styles.layout}>
      <aside className={styles.aside}>
        <div className={styles.asideTop}>
          <p className={styles.asideKicker}>{aside.kicker}</p>
          <h2 className={styles.asideTitle}>{aside.title}</h2>
        </div>
        <div className={styles.asideBottom}>
          <p className={styles.asideDescription}>{aside.description}</p>
          <ul className={styles.features}>
            {aside.features.map((feature) => (
              <li className={styles.feature} key={feature.id}>
                <span className={styles.featureIcon}>
                  <Image alt="" height={18} src={FEATURE_ICONS[feature.id]} unoptimized width={18} />
                </span>
                <span className={styles.featureBody}>
                  <span className={styles.featureTitle}>{feature.title}</span>
                  <span className={styles.featureText}>{feature.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link className={styles.asideLink} href={linkHref}>
            {linkText}
          </Link>
        </div>
      </aside>
      <div className={styles.content}>{children}</div>
    </div>
  )
}

export default AccountLayout
