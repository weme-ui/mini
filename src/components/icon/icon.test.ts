import { mount, shallowMount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import Icon from './icon.vue'

describe('icon', () => {
  it('passes name as the iconify icon prop', () => {
    const wrapper = shallowMount(Icon, {
      props: { name: 'ri:discord-line' },
    })

    expect(wrapper.findComponent({ name: 'Icon' }).props('icon')).toBe('ri:discord-line')
  })

  describe('given a named icon', () => {
    it('renders data-slot, default classes, and has no accessibility violations', async () => {
      const wrapper = mount(Icon, {
        attachTo: document.body,
        props: { name: 'ri:discord-line', ariaHidden: true },
      })

      expect(wrapper.attributes('data-slot')).toBe('icon')
      expect(wrapper.classes()).toEqual(
        expect.arrayContaining(['outline-none', 'shrink-0', 'pointer-events-none']),
      )
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })
  })
})
