import React from 'react';
import { PanelOptionsEditorBuilder } from '@grafana/data';
import { TwinMakerPanelOptions } from './types';

export const plugin = (builder: PanelOptionsEditorBuilder<TwinMakerPanelOptions>) => {
  return builder
    .addTextInput({
      path: 'twinMakerWorkspace',
      name: 'TwinMaker Workspace',
      description: 'AWS TwinMaker workspace ID',
      defaultValue: '',
    })
    .addTextInput({
      path: 'twinMakerScene',
      name: 'TwinMaker Scene',
      description: 'AWS TwinMaker scene ID',
      defaultValue: '',
    })
    .addTextInput({
      path: 'modelUrl',
      name: '3D Model URL',
      description: 'URL to GLB/GLTF model file',
      defaultValue: '',
    })
    .addBooleanSwitch({
      path: 'showRoomLabels',
      name: 'Show Room Labels',
      description: 'Display room labels in 3D view',
      defaultValue: true,
    })
    .addBooleanSwitch({
      path: 'enableInteraction',
      name: 'Enable Interaction',
      description: 'Allow camera controls and object selection',
      defaultValue: true,
    });
};