import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

export const MOTION_EASE = 'power3.out'
export const MOTION_DURATION = 0.75

export { gsap, ScrollTrigger, SplitText }
