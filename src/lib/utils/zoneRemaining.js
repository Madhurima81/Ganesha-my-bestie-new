import GameStateManager from '../services/GameStateManager';

// How many OTHER scenes in the zone are still unfinished. Scenes can be played out of order, so
// reaching a zone's last scene does not mean the zone is done.
export const unfinishedScenesInZone = (zoneId, currentSceneId) => {
  const scenes = GameStateManager.getGameProgress()?.zones?.[zoneId]?.scenes || {};
  return (GameStateManager.constructor.ZONES[zoneId]?.scenes || [])
    .filter((id) => id !== currentSceneId && !scenes[id]?.completed)
    .length;
};
