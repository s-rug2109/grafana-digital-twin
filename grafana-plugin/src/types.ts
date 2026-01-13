export interface TwinMakerPanelOptions {
  twinMakerWorkspace: string;
  twinMakerScene: string;
  modelUrl: string;
  showRoomLabels: boolean;
  enableInteraction: boolean;
  cameraPosition: {
    x: number;
    y: number;
    z: number;
  };
}