// Figure name (from a slide's front-matter `figure.name`) -> component. Unlisted names show the labelled frame.
import { LayersFigure } from './LayersFigure.jsx';
import { FrameFormat } from './FrameFormat.jsx';
import { FrameBuilder } from './FrameBuilder.jsx';
import { AddressOnWire } from './AddressOnWire.jsx';
import { BandwidthMultiples } from './BandwidthMultiples.jsx';
import { LanTopologies } from './LanTopologies.jsx';
import { LinkAddressing } from './LinkAddressing.jsx';
import { ArpFigure } from './ArpFigure.jsx';
import { CollisionSpaceTime } from './CollisionSpaceTime.jsx';
import { TopologyCut } from './TopologyCut.jsx';
import { CrcDrop } from './CrcDrop.jsx';
import { WhoKeeps } from './WhoKeeps.jsx';
import { BridgeDomains } from './BridgeDomains.jsx';
import { SwitchDuplex } from './SwitchDuplex.jsx';
import { Manchester } from './Manchester.jsx';
import { Efficiency } from './Efficiency.jsx';
import { TenTimesFaster } from './TenTimesFaster.jsx';
import { TakingTurns } from './TakingTurns.jsx';

export const figures = {
  'which-layers-ethernet-lives-in': LayersFigure,
  'the-seven-fields': FrameFormat,
  'change-the-data-size-watch-the-padding': FrameBuilder,
  'how-an-address-goes-on-the-wire': AddressOnWire,
  'who-gets-how-much-bandwidth': BandwidthMultiples,
  'how-lans-are-built-today': LanTopologies,
  'can-a-hear-the-collision': CollisionSpaceTime,
  'what-a-lan-is': TopologyCut,
  'who-keeps-the-frame': WhoKeeps,
  'a-bridge-splits-the-collisions': BridgeDomains,
  'a-switch-is-a-bridge-with-many-ports': SwitchDuplex,
  'the-clock-is-hidden-inside-the-signal': Manchester,
  'stretch-the-cable-watch-efficiency-drop': Efficiency,
  'same-frame-10-faster': TenTimesFaster,
  'why-a-maximum-taking-turns': TakingTurns,
};

/** Figures that follow a step player: they get `at` (step index, -1 = all steps shown). */
export const steppedFigures = {
  'same-packet-new-frame-on-every-link': LinkAddressing,
  'finding-a-mac-address-from-an-ip': ArpFigure,
  'what-standard-ethernet-promises': CrcDrop,
};
