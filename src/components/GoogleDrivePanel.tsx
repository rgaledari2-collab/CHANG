import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { User } from 'firebase/auth';
import {
  Folder,
  FileText,
  FileJson,
  FileImage,
  FileAudio,
  FileVideo,
  Upload,
  FolderPlus,
  RefreshCw,
  Search,
  ExternalLink,
  Trash2,
  Edit3,
  CloudUpload,
  RotateCcw,
  LogOut,
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  X,
  HardDrive,
} from 'lucide-react';
import {
  initGoogleAuth,
  googleSignIn,
  googleLogout,
  clearCachedToken,
} from '../services/googleAuth';
import {
  listDriveFiles,
  createDriveFolder,
  uploadDriveFile,
  uploadJsonBackup,
  downloadDriveJson,
  renameDriveFile,
  deleteDriveFile,
  formatDriveDate,
  formatDriveSize,
  FOLDER_MIME_TYPE,
  DriveApiError,
  type DriveFile,
} from '../services/googleDriveService';
import { useSiteConfigActions } from '../config/SiteConfigContext';
import { acquireBodyScrollLock } from '../utils/bodyScrollLock';

interface FolderCrumb {
  id: string;
  name: string;
}

type PendingAction =
  | { type: 'delete'; file: DriveFile }
  | { type: 'restore'; file: DriveFile }
  | { type: 'rename'; file: DriveFile; nextName: string }
  | null;

interface GoogleDrivePanelProps {
  /** Optional callback when used inside a modal wrapper */
  compact?: boolean;
}

function getFileIcon(mimeType: string, name: string) {
  if (mimeType === FOLDER_MIME_TYPE) {
    return <Folder className="w-5 h-5 text-[#C29B53] shrink-0" />;
  }
  if (mimeType === 'application/json' || name.toLowerCase().endsWith('.json')) {
    return <FileJson className="w-5 h-5 text-[#BF1C2C] dark:text-[#E04858] shrink-0" />;
  }
  if (mimeType.startsWith('image/')) {
    return <FileImage className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />;
  }
  if (mimeType.startsWith('audio/')) {
    return <FileAudio className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />;
  }
  if (mimeType.startsWith('video/')) {
    return <FileVideo className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />;
  }
  return <FileText className="w-5 h-5 text-[#525250] dark:text-[#B8B0A6] shrink-0" />;
}

export const GoogleDrivePanel: React.FC<GoogleDrivePanelProps> = ({
  compact = false,
}) => {
  const { config, updateConfig } = useSiteConfigActions();

  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [files, setFiles] = useState<DriveFile[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [breadcrumbs, setBreadcrumbs] = useState<FolderCrumb[]>([
    { id: 'root', name: 'درایو من' },
  ]);

  const [isUploading, setIsUploading] = useState(false);
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [showNewFolderInput, setShowNewFolderInput] = useState(false);

  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [isExecutingAction, setIsExecutingAction] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const currentFolder = breadcrumbs[breadcrumbs.length - 1] || {
    id: 'root',
    name: 'درایو من',
  };

  useEffect(() => {
    const unsubscribe = initGoogleAuth(
      (signedInUser, accessToken) => {
        setUser(signedInUser);
        setToken(accessToken);
        setNeedsAuth(false);
        setIsCheckingAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!statusMessage) return;
    const t = window.setTimeout(() => setStatusMessage(null), 4000);
    return () => window.clearTimeout(t);
  }, [statusMessage]);

  const handleApiError = useCallback((err: unknown, fallback: string) => {
    if (err instanceof DriveApiError && err.status === 401) {
      clearCachedToken();
      setToken(null);
      setNeedsAuth(true);
      setAuthNotice('نشست دسترسی شما به Google Drive منقضی شده است. لطفاً دوباره وارد شوید.');
      return;
    }
    const msg = err instanceof Error ? err.message : fallback;
    setErrorMessage(msg);
  }, []);

  const fetchFiles = useCallback(
    async (activeToken: string, query: string, folderId: string) => {
      setIsLoadingFiles(true);
      setErrorMessage(null);
      try {
        const list = await listDriveFiles(activeToken, { query, folderId });
        setFiles(list);
      } catch (err) {
        handleApiError(err, 'دریافت فهرست فایل‌ها انجام نشد.');
      } finally {
        setIsLoadingFiles(false);
      }
    },
    [handleApiError]
  );

  useEffect(() => {
    if (!token || needsAuth) return;
    const timer = window.setTimeout(() => {
      void fetchFiles(token, searchQuery, currentFolder.id);
    }, searchQuery ? 260 : 0);
    return () => window.clearTimeout(timer);
  }, [token, needsAuth, searchQuery, currentFolder.id, fetchFiles]);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setAuthNotice(null);
    setErrorMessage(null);
    try {
      const result = await googleSignIn();
      setUser(result.user);
      setToken(result.accessToken);
      setNeedsAuth(false);
    } catch {
      setAuthNotice(
        'ورود به Google لغو یا مسدود شد. لطفاً پنجره‌های بازشو (Popup) را مجاز کرده و دوباره تلاش کنید.'
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await googleLogout();
    setUser(null);
    setToken(null);
    setFiles([]);
    setBreadcrumbs([{ id: 'root', name: 'درایو من' }]);
    setSearchQuery('');
    setNeedsAuth(true);
  };

  const handleFileUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0 || !token) return;
    setIsUploading(true);
    setErrorMessage(null);
    try {
      const file = fileList[0];
      await uploadDriveFile(token, file, currentFolder.id);
      setStatusMessage(`فایل «${file.name}» با موفقیت در Google Drive بارگذاری شد.`);
      await fetchFiles(token, searchQuery, currentFolder.id);
    } catch (err) {
      handleApiError(err, 'بارگذاری فایل ناموفق بود.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim() || !token) return;
    setIsCreatingFolder(true);
    setErrorMessage(null);
    try {
      const created = await createDriveFolder(
        token,
        newFolderName.trim(),
        currentFolder.id
      );
      setNewFolderName('');
      setShowNewFolderInput(false);
      setStatusMessage(`پوشه «${created.name}» ایجاد شد.`);
      await fetchFiles(token, searchQuery, currentFolder.id);
    } catch (err) {
      handleApiError(err, 'ساخت پوشه ناموفق بود.');
    } finally {
      setIsCreatingFolder(false);
    }
  };

  const handleSaveBackup = async () => {
    if (!token) return;
    setIsUploading(true);
    setErrorMessage(null);
    try {
      const stamp = new Date().toISOString().slice(0, 10);
      const fileName = `chang-music-academy-backup-${stamp}.json`;
      await uploadJsonBackup(token, fileName, config, currentFolder.id);
      setStatusMessage(`پشتیبان کامل سایت با نام «${fileName}» در درایو ذخیره شد.`);
      await fetchFiles(token, searchQuery, currentFolder.id);
    } catch (err) {
      handleApiError(err, 'ذخیره پشتیبان در Google Drive ناموفق بود.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleConfirmPendingAction = async () => {
    if (!pendingAction || !token) return;
    setIsExecutingAction(true);
    setErrorMessage(null);
    try {
      if (pendingAction.type === 'delete') {
        await deleteDriveFile(token, pendingAction.file.id);
        setStatusMessage(`«${pendingAction.file.name}» از Google Drive حذف شد.`);
        await fetchFiles(token, searchQuery, currentFolder.id);
      } else if (pendingAction.type === 'rename') {
        if (!pendingAction.nextName.trim()) {
          setIsExecutingAction(false);
          return;
        }
        await renameDriveFile(token, pendingAction.file.id, pendingAction.nextName.trim());
        setStatusMessage(
          `نام فایل به «${pendingAction.nextName.trim()}» تغییر یافت.`
        );
        await fetchFiles(token, searchQuery, currentFolder.id);
      } else if (pendingAction.type === 'restore') {
        const parsed = await downloadDriveJson<Record<string, unknown>>(
          token,
          pendingAction.file.id
        );
        if (!parsed || typeof parsed !== 'object' || !('siteName' in parsed)) {
          throw new Error(
            'ساختار این فایل JSON با پشتیبان تنظیمات آموزشگاه موسیقی چنگ مطابقت ندارد.'
          );
        }
        updateConfig(parsed);
        setStatusMessage(
          `تنظیمات سایت از فایل «${pendingAction.file.name}» با موفقیت بازیابی شد.`
        );
      }
      setPendingAction(null);
    } catch (err) {
      handleApiError(err, 'اجرای عملیات روی Google Drive انجام نشد.');
    } finally {
      setIsExecutingAction(false);
    }
  };

  if (isCheckingAuth) {
    return (
      <div className="p-10 flex flex-col items-center justify-center gap-3 text-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#ECEBE8] dark:border-white/15 border-t-[#BF1C2C] animate-spin" />
        <p className="text-[13px] font-bold text-[#525250] dark:text-[#B8B0A6]">
          در حال بررسی وضعیت اتصال به Google Drive...
        </p>
      </div>
    );
  }

  if (needsAuth) {
    return (
      <div
        className={`rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 text-center flex flex-col items-center justify-center gap-5 ${
          compact ? 'p-6 sm:p-8' : 'p-8 sm:p-12'
        }`}
      >
        <div className="w-14 h-14 rounded-2xl bg-[#BF1C2C]/10 dark:bg-[#E04858]/15 text-[#BF1C2C] dark:text-[#E5C787] flex items-center justify-center">
          <HardDrive className="w-7 h-7" />
        </div>

        <div className="space-y-2 max-w-md">
          <h3 className="font-display text-[20px] sm:text-[22px] font-black text-[#141414] dark:text-[#f5f0ea]">
            اتصال به بایگانی ابری Google Drive
          </h3>
          <p className="text-[13.5px] text-[#525250] dark:text-[#B8B0A6] leading-[1.85]">
            با ورود به حساب Google خود می‌توانید فایل‌ها و نت‌های آموزشی واقعی Google Drive را مشاهده و جستجو کنید، پوشه بسازید، فایل بارگذاری کنید و از تنظیمات آموزشگاه پشتیبان ابری بگیرید یا بازیابی نمایید.
          </p>
        </div>

        {authNotice && (
          <div className="w-full max-w-md flex items-start gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-[12.5px] text-right">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{authNotice}</span>
          </div>
        )}

        <button
          type="button"
          onClick={handleLogin}
          disabled={isLoggingIn}
          className="gsi-material-button"
        >
          <div className="gsi-material-button-state" />
          <div className="gsi-material-button-content-wrapper">
            <div className="gsi-material-button-icon">
              <svg
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
                style={{ display: 'block' }}
              >
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                />
                <path fill="none" d="M0 0h48v48H0z" />
              </svg>
            </div>
            <span className="gsi-material-button-contents">
              {isLoggingIn ? 'در حال اتصال...' : 'Sign in with Google'}
            </span>
          </div>
        </button>

        <p className="text-[11px] text-[#786E65] dark:text-[#8E867E]">
          توکن دسترسی فقط در حافظه موقت مرورگر نگهداری می‌شود و هیچ اطلاعاتی بدون اجازه شما ذخیره یا حذف نخواهد شد.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-right">
      {/* Connected Account & Toolbar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || 'حساب گوگل'}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full border border-[#ECEBE8] dark:border-white/15 shrink-0 object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-[#BF1C2C]/10 text-[#BF1C2C] flex items-center justify-center shrink-0 font-black text-sm">
                {(user?.displayName || user?.email || 'G').charAt(0).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <div className="text-[13.5px] font-extrabold text-[#141414] dark:text-[#f5f0ea] truncate">
                {user?.displayName || 'کاربر Google Drive'}
              </div>
              <div
                dir="ltr"
                className="text-[11.5px] text-[#525250] dark:text-[#B8B0A6] truncate text-right"
              >
                {user?.email}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => token && void fetchFiles(token, searchQuery, currentFolder.id)}
              disabled={isLoadingFiles}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#ECEBE8] dark:border-white/15 text-[12px] font-bold text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] transition-colors cursor-pointer disabled:opacity-60"
              title="به‌روزرسانی لیست فایل‌ها"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isLoadingFiles ? 'animate-spin' : ''}`}
              />
              <span>به‌روزرسانی</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-red-500/30 text-red-600 dark:text-red-400 hover:bg-red-500/10 text-[12px] font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>خروج</span>
            </button>
          </div>
        </div>

        {/* Search & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-3 border-t border-[#ECEBE8] dark:border-white/10">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[#786E65] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجوی نام فایل یا پوشه در Google Drive..."
              className="w-full h-10 pr-9 pl-8 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 focus:border-[#BF1C2C] focus:outline-none text-[13px] text-[#141414] dark:text-[#f5f0ea]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="پاک کردن جستجو"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#525250] hover:text-[#BF1C2C] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={(e) => void handleFileUpload(e.target.files)}
            />
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[12px] font-bold transition-colors cursor-pointer disabled:opacity-60"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{isUploading ? 'در حال ارسال...' : 'آپلود فایل'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowNewFolderInput((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-xl border border-[#ECEBE8] dark:border-white/15 hover:border-[#C29B53] text-[#141414] dark:text-[#f5f0ea] text-[12px] font-bold transition-colors cursor-pointer"
            >
              <FolderPlus className="w-3.5 h-3.5 text-[#C29B53]" />
              <span>پوشه جدید</span>
            </button>

            <button
              type="button"
              disabled={isUploading}
              onClick={handleSaveBackup}
              className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-xl bg-[#141414] dark:bg-white/10 text-[#E5C787] hover:bg-[#BF1C2C] hover:text-white text-[12px] font-bold transition-colors cursor-pointer disabled:opacity-60"
            >
              <CloudUpload className="w-3.5 h-3.5" />
              <span>پشتیبان تنظیمات سایت</span>
            </button>
          </div>
        </div>

        {/* New Folder Inline Form */}
        {showNewFolderInput && (
          <form
            onSubmit={handleCreateFolder}
            className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#ECEBE8] dark:border-white/10"
          >
            <input
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="نام پوشه جدید (مثلاً نت‌های پیانو)..."
              autoFocus
              className="flex-1 min-w-[200px] h-9 px-3 rounded-lg bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 focus:border-[#C29B53] focus:outline-none text-[12.5px] text-[#141414] dark:text-[#f5f0ea]"
            />
            <button
              type="submit"
              disabled={isCreatingFolder || !newFolderName.trim()}
              className="h-9 px-4 rounded-lg bg-[#C29B53] text-[#141414] text-[12px] font-bold cursor-pointer disabled:opacity-50"
            >
              {isCreatingFolder ? 'در حال ساخت...' : 'ایجاد'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowNewFolderInput(false);
                setNewFolderName('');
              }}
              className="h-9 px-3 rounded-lg border border-[#ECEBE8] dark:border-white/15 text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6] cursor-pointer"
            >
              انصراف
            </button>
          </form>
        )}

        {/* Breadcrumbs */}
        {!searchQuery && (
          <div className="flex items-center gap-1 flex-wrap text-[12px] text-[#525250] dark:text-[#B8B0A6]">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={crumb.id}>
                  <button
                    type="button"
                    disabled={isLast}
                    onClick={() => setBreadcrumbs((prev) => prev.slice(0, idx + 1))}
                    className={`font-bold transition-colors ${
                      isLast
                        ? 'text-[#BF1C2C] dark:text-[#E5C787]'
                        : 'hover:text-[#141414] dark:hover:text-white cursor-pointer'
                    }`}
                  >
                    {crumb.name}
                  </button>
                  {!isLast && <ChevronLeft className="w-3.5 h-3.5 opacity-60" />}
                </React.Fragment>
              );
            })}
          </div>
        )}
      </div>

      {/* Status / Error Banner */}
      {statusMessage && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-[12.5px] font-bold">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 text-[12.5px] font-bold">
          <span className="inline-flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </span>
          <button
            type="button"
            onClick={() => token && void fetchFiles(token, searchQuery, currentFolder.id)}
            className="underline text-[12px] cursor-pointer"
          >
            تلاش مجدد
          </button>
        </div>
      )}

      {/* Files List */}
      <div className="rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 overflow-hidden">
        {isLoadingFiles ? (
          <div className="p-4 space-y-2.5" aria-label="در حال بارگذاری فایل‌ها">
            {[1, 2, 3, 4].map((row) => (
              <div
                key={row}
                className="h-12 rounded-xl bg-[#ECEBE8]/60 dark:bg-white/5 animate-pulse"
              />
            ))}
          </div>
        ) : files.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <Folder className="w-10 h-10 mx-auto text-[#C29B53]/70" />
            <p className="text-[13.5px] font-bold text-[#141414] dark:text-[#f5f0ea]">
              {searchQuery
                ? 'فایلی مطابق با جستجوی شما پیدا نشد.'
                : 'این پوشه در Google Drive خالی است.'}
            </p>
            <p className="text-[12px] text-[#525250] dark:text-[#B8B0A6]">
              می‌توانید یک فایل بارگذاری کنید، پوشه جدید بسازید یا پشتیبان تنظیمات سایت را ذخیره نمایید.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#ECEBE8] dark:divide-white/10">
            {files.map((file) => {
              const isFolder = file.mimeType === FOLDER_MIME_TYPE;
              const isJson =
                file.mimeType === 'application/json' ||
                file.name.toLowerCase().endsWith('.json');
              return (
                <div
                  key={file.id}
                  className="px-4 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 hover:bg-[#FCFCFB] dark:hover:bg-white/[0.03] transition-colors"
                >
                  <button
                    type="button"
                    disabled={!isFolder}
                    onClick={() => {
                      if (isFolder) {
                        setSearchQuery('');
                        setBreadcrumbs((prev) => [
                          ...prev,
                          { id: file.id, name: file.name },
                        ]);
                      }
                    }}
                    className={`flex items-center gap-3 min-w-0 flex-1 text-right ${
                      isFolder ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    {getFileIcon(file.mimeType, file.name)}
                    <div className="min-w-0">
                      <div className="text-[13px] font-extrabold text-[#141414] dark:text-[#f5f0ea] truncate">
                        {file.name}
                      </div>
                      <div className="text-[11px] text-[#525250] dark:text-[#B8B0A6] flex items-center gap-2">
                        <span>{isFolder ? 'پوشه' : formatDriveSize(file.size)}</span>
                        <span>·</span>
                        <span>{formatDriveDate(file.modifiedTime)}</span>
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {isJson && (
                      <button
                        type="button"
                        onClick={() => setPendingAction({ type: 'restore', file })}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#C29B53]/50 text-[#9A7A3A] dark:text-[#E5C787] hover:bg-[#C29B53]/15 text-[11px] font-bold cursor-pointer"
                        title="بازیابی تنظیمات سایت از این فایل پشتیبان"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>بازیابی</span>
                      </button>
                    )}

                    {file.webViewLink && (
                      <a
                        href={file.webViewLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg border border-[#ECEBE8] dark:border-white/15 text-[#525250] dark:text-[#B8B0A6] hover:border-[#BF1C2C] hover:text-[#BF1C2C] transition-colors"
                        title="باز کردن در Google Drive"
                        aria-label={`باز کردن ${file.name} در Google Drive`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        setPendingAction({
                          type: 'rename',
                          file,
                          nextName: file.name,
                        })
                      }
                      className="p-2 rounded-lg border border-[#ECEBE8] dark:border-white/15 text-[#525250] dark:text-[#B8B0A6] hover:border-[#C29B53] hover:text-[#C29B53] transition-colors cursor-pointer"
                      title="تغییر نام"
                      aria-label={`تغییر نام ${file.name}`}
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setPendingAction({ type: 'delete', file })}
                      className="p-2 rounded-lg border border-red-500/25 text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                      title="حذف از Google Drive"
                      aria-label={`حذف ${file.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Explicit Confirmation Dialog for All Destructive / Mutating Operations */}
      {pendingAction &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir="rtl"
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/70"
            onClick={(e) => {
              if (e.target === e.currentTarget && !isExecutingAction) {
                setPendingAction(null);
              }
            }}
          >
            <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 shadow-2xl p-5 sm:p-6 space-y-4 text-right">
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-display text-[17px] font-black text-[#141414] dark:text-[#f5f0ea]">
                  {pendingAction.type === 'delete'
                    ? 'تأیید حذف از Google Drive'
                    : pendingAction.type === 'rename'
                    ? 'تأیید تغییر نام فایل'
                    : 'تأیید بازیابی تنظیمات سایت'}
                </h4>
                <button
                  type="button"
                  disabled={isExecutingAction}
                  onClick={() => setPendingAction(null)}
                  className="p-1.5 rounded-lg border border-[#ECEBE8] dark:border-white/15 text-[#525250] hover:border-[#BF1C2C] cursor-pointer"
                  aria-label="بستن"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {pendingAction.type === 'delete' && (
                <p className="text-[13px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
                  آیا از حذف فایل/پوشه «
                  <strong className="text-[#141414] dark:text-white">
                    {pendingAction.file.name}
                  </strong>
                  » از Google Drive اطمینان دارید؟ این عملیات قابل بازگشت نیست.
                </p>
              )}

              {pendingAction.type === 'restore' && (
                <p className="text-[13px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
                  آیا مایلید تنظیمات فعلی سایت با محتوای فایل پشتیبان «
                  <strong className="text-[#141414] dark:text-white">
                    {pendingAction.file.name}
                  </strong>
                  » جایگزین شود؟
                </p>
              )}

              {pendingAction.type === 'rename' && (
                <div className="space-y-2">
                  <p className="text-[12.5px] text-[#525250] dark:text-[#B8B0A6]">
                    نام جدید برای «{pendingAction.file.name}» را وارد کنید:
                  </p>
                  <input
                    type="text"
                    value={pendingAction.nextName}
                    onChange={(e) =>
                      setPendingAction({
                        ...pendingAction,
                        nextName: e.target.value,
                      })
                    }
                    autoFocus
                    className="w-full h-10 px-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 focus:border-[#C29B53] focus:outline-none text-[13px] text-[#141414] dark:text-[#f5f0ea]"
                  />
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  disabled={isExecutingAction}
                  onClick={() => setPendingAction(null)}
                  className="px-4 py-2 rounded-xl border border-[#ECEBE8] dark:border-white/15 text-[12.5px] font-bold text-[#141414] dark:text-[#f5f0ea] cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="button"
                  disabled={
                    isExecutingAction ||
                    (pendingAction.type === 'rename' &&
                      !pendingAction.nextName.trim())
                  }
                  onClick={handleConfirmPendingAction}
                  className={`px-4 py-2 rounded-xl text-white text-[12.5px] font-bold cursor-pointer disabled:opacity-50 ${
                    pendingAction.type === 'delete'
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'bg-[#BF1C2C] hover:bg-[#9E1523]'
                  }`}
                >
                  {isExecutingAction
                    ? 'در حال انجام...'
                    : pendingAction.type === 'delete'
                    ? 'تأیید و حذف'
                    : pendingAction.type === 'rename'
                    ? 'ذخیره نام جدید'
                    : 'تأیید و بازیابی'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

interface GoogleDriveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GoogleDriveModal: React.FC<GoogleDriveModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const releaseScroll = acquireBodyScrollLock();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const tag = (document.activeElement?.tagName || '').toLowerCase();
        if (tag !== 'input' && tag !== 'textarea') onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      releaseScroll();
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="google-drive-modal-title"
      className="fixed inset-0 z-[115] flex items-end sm:items-center justify-center sm:p-4 bg-black/72"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[92dvh] rounded-t-3xl sm:rounded-2xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 shadow-2xl flex flex-col overflow-hidden">
        <div className="px-5 py-4 bg-white dark:bg-[#141110] border-b border-[#ECEBE8] dark:border-white/10 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 text-right">
            <HardDrive className="w-5 h-5 text-[#BF1C2C] dark:text-[#E5C787] shrink-0" />
            <div>
              <h2
                id="google-drive-modal-title"
                className="font-display text-[17px] font-black text-[#141414] dark:text-[#f5f0ea]"
              >
                بایگانی ابری Google Drive
              </h2>
              <p className="text-[11.5px] text-[#525250] dark:text-[#B8B0A6]">
                مدیریت نت‌ها، اسناد و پشتیبان تنظیمات آموزشگاه موسیقی چنگ
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-9 h-9 rounded-xl border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] flex items-center justify-center text-[#141414] dark:text-[#f5f0ea] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain p-4 sm:p-6">
          <GoogleDrivePanel compact />
        </div>
      </div>
    </div>,
    document.body
  );
};
