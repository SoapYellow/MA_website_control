import React from 'react'
import ReplayControls from '../features/replay/ReplayControls'
import ReplayHeader from '../features/replay/ReplayHeader'
import ReplayCanvas from '../features/replay/ReplayCanvas'

const Replay = () => (
  <div className="row">
    <ReplayControls />
    <ReplayCanvas />
  </div>
)


export default Replay
