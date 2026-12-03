import { useEffect, useLayoutEffect, useRef } from 'react'
import { mount as mountPlayful } from './playful'
import { mount as mountQuiet } from './quiet'
import { mount as mountWarm } from './warm'

// React adapters for the MIT-licensed Susegad UI loader drawings.
// Source: https://github.com/sarat-asymmetrica/susegad-ui/tree/main/packages/components/loader
// The playful drawing is a custom metal top; quiet/warm retain the reference.
// See the adjacent LICENSE for the original loader implementation.
function createSkin(mount) {
  return function Skin({ motion, visible }) {
    const host = useRef(null)
    const drawing = useRef(null)
    const context = useRef({ motion, visible })
    context.current.motion = motion
    context.current.visible = visible
    useLayoutEffect(() => {
      const ctx = { motion, visible:context.current.visible }
      context.current = ctx
      const instance = mount(host.current, ctx)
      drawing.current = instance
      instance.update()
      return () => { instance.destroy(); drawing.current = null }
    }, [motion])
    useEffect(() => {
      context.current.visible = visible
      drawing.current?.update()
    }, [visible])
    return <span ref={host} className="sg-loader__drawing" aria-hidden="true" />
  }
}

export const QuietSkin = createSkin(mountQuiet)
export const WarmSkin = createSkin(mountWarm)
export const PlayfulSkin = createSkin(mountPlayful)
