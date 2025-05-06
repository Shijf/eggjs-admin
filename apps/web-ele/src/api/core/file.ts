import { requestClient } from '#/api/request';

export namespace FileApi {
  export interface FileItem {
    id: number;
    filename: string;
    originalname: string;
    mimetype: string;
    size: number;
    url: string;
    isImage: boolean;
    isPrivate: boolean;
    createdAt: string;
  }

  export interface FileListParams {
    page?: number;
    pageSize?: number;
    filename?: string;
    mimetype?: string;
    isImage?: boolean;
    isPrivate?: boolean;
    uploaderId?: number;
  }

  export interface FileListResult {
    list: FileItem[];
    total: number;
    page: number;
    pageSize: number;
  }

  export interface UploadResult {
    id: number;
    filename: string;
    originalname: string;
    mimetype: string;
    size: number;
    url: string;
    isImage: boolean;
    isPrivate: boolean;
    createdAt: string;
  }
}

/**
 * 获取文件列表
 */
export async function getFilesApi(params?: FileApi.FileListParams) {
  return requestClient.get<FileApi.FileListResult>('/api/files', { params });
}

/**
 * 上传文件
 */
export async function uploadFileApi(file: File, isPrivate = false) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('isPrivate', isPrivate ? 'true' : 'false');

  return requestClient.post<FileApi.UploadResult>('/api/files/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
}

/**
 * 删除文件
 */
export async function deleteFileApi(id: number) {
  return requestClient.delete(`/api/files/${id}`);
} 
