'use client'

import { EyeFilled, EyeInvisibleFilled } from '@ant-design/icons'
import { Input } from 'antd'
import type { ComponentProps } from 'react'

const renderVisibilityIcon = (visible: boolean) =>
  visible ? <EyeInvisibleFilled /> : <EyeFilled />

// Password field with the design's filled eye toggle
const PasswordInput = (props: ComponentProps<typeof Input.Password>) => (
  <Input.Password iconRender={renderVisibilityIcon} {...props} />
)

export default PasswordInput
