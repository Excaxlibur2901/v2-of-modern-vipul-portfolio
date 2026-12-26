export const RESUME_PDF_PATH = '/resume/Vipul_Ahirrao_Resume.pdf'
export const RESUME_DOWNLOAD_NAME = 'Vipul_Ahirrao_Resume.pdf'
export const RESUME_PREVIEW_IMAGE = '/resume/resume-page-1.png'

export function triggerResumeDownload() {
  const link = document.createElement('a')
  link.href = RESUME_PDF_PATH
  link.download = RESUME_DOWNLOAD_NAME
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
