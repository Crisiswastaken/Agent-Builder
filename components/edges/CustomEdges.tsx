'use client';

import React from 'react';
import { EdgeProps, getSmoothStepPath, EdgeLabelRenderer } from 'reactflow';

// Standard edge (purple)
export function StandardEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 8,
  });

  return (
    <>
      <path
        id={id}
        style={{
          stroke: '#8b5cf6', // Purple - agent color
          strokeWidth: 2,
          ...style,
        }}
        className="react-flow__edge-path animated"
        d={edgePath}
        markerEnd={markerEnd}
      />
      {data?.label && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              fontSize: 11,
              fontWeight: 600,
              pointerEvents: 'all',
            }}
            className="nodrag nopan px-2 py-1 bg-white border border-gray-200 rounded-md shadow-sm text-gray-700"
          >
            {data.label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

// Pass edge (green) - for guardrails and conditionals
export function PassEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 8,
  });

  return (
    <>
      <path
        id={id}
        style={{
          stroke: '#10b981', // Green - success
          strokeWidth: 2.5,
          ...style,
        }}
        className="react-flow__edge-path"
        d={edgePath}
        markerEnd={markerEnd}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            fontSize: 11,
            fontWeight: 600,
            pointerEvents: 'all',
          }}
          className="nodrag nopan px-2 py-1 bg-green-50 border border-green-200 rounded-md shadow-sm text-green-700"
        >
          ✓ Pass
        </div>
      </EdgeLabelRenderer>
    </>
  );
}

// Fail edge (red) - for guardrails and conditionals
export function FailEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 8,
  });

  return (
    <>
      <path
        id={id}
        style={{
          stroke: '#ef4444', // Red - danger
          strokeWidth: 2.5,
          strokeDasharray: '5,5',
          ...style,
        }}
        className="react-flow__edge-path"
        d={edgePath}
        markerEnd={markerEnd}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            fontSize: 11,
            fontWeight: 600,
            pointerEvents: 'all',
          }}
          className="nodrag nopan px-2 py-1 bg-red-50 border border-red-200 rounded-md shadow-sm text-red-700"
        >
          ✗ Fail
        </div>
      </EdgeLabelRenderer>
    </>
  );
}

// True edge (blue) - for if/else conditionals
export function TrueEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 8,
  });

  return (
    <>
      <path
        id={id}
        style={{
          stroke: '#3b82f6', // Blue
          strokeWidth: 2.5,
          ...style,
        }}
        className="react-flow__edge-path"
        d={edgePath}
        markerEnd={markerEnd}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            fontSize: 11,
            fontWeight: 600,
            pointerEvents: 'all',
          }}
          className="nodrag nopan px-2 py-1 bg-blue-50 border border-blue-200 rounded-md shadow-sm text-blue-700"
        >
          True
        </div>
      </EdgeLabelRenderer>
    </>
  );
}

// False edge (orange) - for if/else conditionals
export function FalseEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 8,
  });

  return (
    <>
      <path
        id={id}
        style={{
          stroke: '#f97316', // Orange
          strokeWidth: 2.5,
          strokeDasharray: '5,5',
          ...style,
        }}
        className="react-flow__edge-path"
        d={edgePath}
        markerEnd={markerEnd}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            fontSize: 11,
            fontWeight: 600,
            pointerEvents: 'all',
          }}
          className="nodrag nopan px-2 py-1 bg-orange-50 border border-orange-200 rounded-md shadow-sm text-orange-700"
        >
          False
        </div>
      </EdgeLabelRenderer>
    </>
  );
}

// Approved edge (green) - for user approval nodes
export function ApprovedEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 8,
  });

  return (
    <>
      <path
        id={id}
        style={{
          stroke: '#10b981', // Green - success
          strokeWidth: 2.5,
          ...style,
        }}
        className="react-flow__edge-path"
        d={edgePath}
        markerEnd={markerEnd}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            fontSize: 11,
            fontWeight: 600,
            pointerEvents: 'all',
          }}
          className="nodrag nopan px-2 py-1 bg-green-50 border border-green-200 rounded-md shadow-sm text-green-700"
        >
          ✓ Approved
        </div>
      </EdgeLabelRenderer>
    </>
  );
}

// Rejected edge (red) - for user approval nodes
export function RejectedEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 8,
  });

  return (
    <>
      <path
        id={id}
        style={{
          stroke: '#ef4444', // Red - danger
          strokeWidth: 2.5,
          strokeDasharray: '5,5',
          ...style,
        }}
        className="react-flow__edge-path"
        d={edgePath}
        markerEnd={markerEnd}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            fontSize: 11,
            fontWeight: 600,
            pointerEvents: 'all',
          }}
          className="nodrag nopan px-2 py-1 bg-red-50 border border-red-200 rounded-md shadow-sm text-red-700"
        >
          ✗ Rejected
        </div>
      </EdgeLabelRenderer>
    </>
  );
}
