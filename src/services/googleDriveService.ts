export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  modifiedTime?: string;
  webViewLink?: string;
  iconLink?: string;
  parents?: string[];
}

export class DriveApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'DriveApiError';
    this.status = status;
  }
}

const DRIVE_API_BASE = 'https://www.googleapis.com/drive/v3';
const DRIVE_UPLOAD_BASE = 'https://www.googleapis.com/upload/drive/v3';

export const FOLDER_MIME_TYPE = 'application/vnd.google-apps.folder';

async function parseError(res: Response, fallback: string): Promise<DriveApiError> {
  try {
    const data = await res.json();
    const message = data?.error?.message || fallback;
    return new DriveApiError(message, res.status);
  } catch {
    return new DriveApiError(fallback, res.status);
  }
}

function escapeDriveQuery(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

export async function listDriveFiles(
  accessToken: string,
  options: { query?: string; folderId?: string; pageSize?: number } = {}
): Promise<DriveFile[]> {
  const { query = '', folderId = 'root', pageSize = 40 } = options;
  const clauses: string[] = ['trashed = false'];

  const trimmed = query.trim();
  if (trimmed) {
    clauses.push(`name contains '${escapeDriveQuery(trimmed)}'`);
  } else {
    clauses.push(`'${escapeDriveQuery(folderId)}' in parents`);
  }

  const params = new URLSearchParams({
    q: clauses.join(' and '),
    pageSize: String(pageSize),
    orderBy: 'folder,modifiedTime desc',
    fields:
      'files(id,name,mimeType,size,modifiedTime,webViewLink,iconLink,parents)',
  });

  const res = await fetch(`${DRIVE_API_BASE}/files?${params.toString()}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!res.ok) {
    throw await parseError(res, 'دریافت فهرست فایل‌های Google Drive انجام نشد.');
  }

  const data = await res.json();
  return Array.isArray(data.files) ? (data.files as DriveFile[]) : [];
}

export async function createDriveFolder(
  accessToken: string,
  name: string,
  parentId: string = 'root'
): Promise<DriveFile> {
  const res = await fetch(
    `${DRIVE_API_BASE}/files?fields=id,name,mimeType,modifiedTime,webViewLink,parents`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: name.trim(),
        mimeType: FOLDER_MIME_TYPE,
        parents: [parentId],
      }),
    }
  );

  if (!res.ok) {
    throw await parseError(res, 'ساخت پوشه جدید در Google Drive انجام نشد.');
  }

  return (await res.json()) as DriveFile;
}

export async function uploadDriveFile(
  accessToken: string,
  file: File,
  parentId: string = 'root'
): Promise<DriveFile> {
  const metadata = {
    name: file.name,
    parents: [parentId],
  };

  const form = new FormData();
  form.append(
    'metadata',
    new Blob([JSON.stringify(metadata)], { type: 'application/json' })
  );
  form.append('file', file);

  const res = await fetch(
    `${DRIVE_UPLOAD_BASE}/files?uploadType=multipart&fields=id,name,mimeType,size,modifiedTime,webViewLink,parents`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}` },
      body: form,
    }
  );

  if (!res.ok) {
    throw await parseError(res, 'بارگذاری فایل در Google Drive ناموفق بود.');
  }

  return (await res.json()) as DriveFile;
}

export async function uploadJsonBackup(
  accessToken: string,
  filename: string,
  payload: unknown,
  parentId: string = 'root'
): Promise<DriveFile> {
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const file = new File([blob], filename, { type: 'application/json' });
  return uploadDriveFile(accessToken, file, parentId);
}

export async function downloadDriveJson<T = Record<string, unknown>>(
  accessToken: string,
  fileId: string
): Promise<T> {
  const res = await fetch(`${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}?alt=media`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!res.ok) {
    throw await parseError(res, 'خواندن محتوای فایل JSON از Google Drive ناموفق بود.');
  }

  return (await res.json()) as T;
}

export async function renameDriveFile(
  accessToken: string,
  fileId: string,
  newName: string
): Promise<DriveFile> {
  const res = await fetch(
    `${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}?fields=id,name,mimeType,size,modifiedTime,webViewLink,parents`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: newName.trim() }),
    }
  );

  if (!res.ok) {
    throw await parseError(res, 'تغییر نام فایل در Google Drive انجام نشد.');
  }

  return (await res.json()) as DriveFile;
}

export async function deleteDriveFile(
  accessToken: string,
  fileId: string
): Promise<void> {
  const res = await fetch(`${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!res.ok) {
    throw await parseError(res, 'حذف فایل از Google Drive ناموفق بود.');
  }
}

export function formatDriveSize(bytes?: string): string {
  if (!bytes) return '—';
  const num = Number(bytes);
  if (!Number.isFinite(num) || num <= 0) return '—';
  if (num < 1024) return `${num.toLocaleString('fa-IR')} بایت`;
  if (num < 1024 * 1024) return `${(num / 1024).toFixed(1)} کیلوبایت`;
  return `${(num / (1024 * 1024)).toFixed(2)} مگابایت`;
}

export function formatDriveDate(iso?: string): string {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleDateString('fa-IR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '—';
  }
}
