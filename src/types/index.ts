// src/types/index.ts

export interface Grace {
  id: number;
  title: string; 
  link: string;
  description?: string;
  tags: string[];
  player: string;
  created?: string;
  last_modified?: string;
}

export interface GraceFormData {
  title: string; 
  link: string;
  description: string;
  tags: string[];
}

export interface UpdateGraceFormData {
  title?: string; 
  description?: string;
  tags?: string[];
}

export interface Edge {
  id: string;
  source: string;
  target: string;
}

export interface Node {
  id: string;
  data: {
    label: string;
    link: string; 
    description?: string;
    tags?: string[];
  };
}

export interface NodesResponse {
  nodes: Node[];
}

export interface EdgesResponse {
  edges: Edge[];
}