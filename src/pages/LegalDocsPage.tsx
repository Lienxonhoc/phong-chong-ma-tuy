import React, { useMemo, useState } from 'react';
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Filter,
  Info,
  Scale,
  Search,
  X,
  AlertCircle,
} from 'lucide-react';
import { useSiteData } from '../context/DataContext';
import type { LegalDocStatus, LegalDocType, LegalDocument } from '../types';

const DOC_TYPES: ('Tất cả' | LegalDocType)[] = [
  'Tất cả',
  'Luật',
  'Nghị quyết',
  'Nghị định',
  'Thông tư',
  'Quyết định',
  'Tài liệu hướng dẫn',
];

const STATUS_OPTIONS: ('Tất cả' | LegalDocStatus)[] = [
  'Tất cả',
  'Còn hiệu lực',
  'Còn hiệu lực (được sửa đổi, bổ sung)',
  'Hết hiệu lực',
];

function getStatusBadge(status: LegalDocStatus) {
  if (status === 'Còn hiệu lực') {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  }
  if (status === 'Còn hiệu lực (được sửa đổi, bổ sung)') {
    return 'bg-amber-50 text-amber-800 border-amber-200';
  }
  return 'bg-slate-100 text-slate-600 border-slate-300';
}

export const LegalDocsPage: React.FC = () => {
  const { data } = useSiteData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<'Tất cả' | LegalDocType>('Tất cả');
  const [selectedStatus, setSelectedStatus] = useState<'Tất cả' | LegalDocStatus>('Tất cả');
  const [selectedAuthority, setSelectedAuthority] = useState<string>('Tất cả');
  const [activeDoc, setActiveDoc] = useState<LegalDocument | null>(null);

  const authorities = useMemo(() => {
    const unique = Array.from(new Set(data.legalDocs.map((d) => d.authority)));
    return ['Tất cả', ...unique];
  }, [data.legalDocs]);

  const filteredDocs = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return data.legalDocs.filter((doc) => {
      if (selectedType !== 'Tất cả' && doc.type !== selectedType) return false;
      if (selectedStatus !== 'Tất cả' && doc.status !== selectedStatus) return false;
      if (selectedAuthority !== 'Tất cả' && doc.authority !== selectedAuthority) return false;
      if (!q) return true;
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.docNumber.toLowerCase().includes(q) ||
        doc.authority.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q)
      );
    });
  }, [data.legalDocs, searchTerm, selectedType, selectedStatus, selectedAuthority]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedType('Tất cả');
    setSelectedStatus('Tất cả');
    setSelectedAuthority('Tất cả');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#0B4F8C] via-[#1565C0] to-[#0E9F6E] p-6 text-white shadow-lg sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-100">
              <Scale className="h-4 w-4" />
              Chuyên mục 1 • Nguồn chính thống
            </div>
            <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              Văn bản pháp luật về phòng, chống ma túy
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
              Hệ thống tra cứu Luật, Nghị quyết, Nghị định, Thông tư và Quyết định liên quan đến
              phòng, chống ma túy, trích dẫn trực tiếp từ Cổng Thông tin điện tử Chính phủ
              (vanban.chinhphu.vn) và Cơ sở dữ liệu Quốc gia về Văn bản pháp luật (vbpl.vn).
            </p>
          </div>
          <div className="shrink-0 rounded-2xl border border-white/20 bg-white/10 p-4 text-sm backdrop-blur-sm">
            <div className="text-xs font-semibold text-emerald-200">Cập nhật rà soát gần nhất</div>
            <div className="mt-1 text-xl font-extrabold">11/12/2026</div>
            <div className="mt-1 text-xs text-blue-100">
              Tổng số: {data.legalDocs.length} văn bản
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter Panel */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm theo tên văn bản, số hiệu (vd: 120/2025/QH15, 173/2024)..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-11 pr-4 text-sm text-slate-900 focus:border-[#0B4F8C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="lg:col-span-3">
            <select
              value={selectedAuthority}
              onChange={(e) => setSelectedAuthority(e.target.value)}
              aria-label="Lọc theo cơ quan ban hành"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-[#0B4F8C] focus:bg-white focus:outline-none"
            >
              {authorities.map((auth) => (
                <option key={auth} value={auth}>
                  {auth === 'Tất cả' ? 'Cơ quan ban hành: Tất cả' : auth}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-4">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as 'Tất cả' | LegalDocStatus)}
              aria-label="Lọc theo tình trạng hiệu lực"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-[#0B4F8C] focus:bg-white focus:outline-none"
            >
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st === 'Tất cả' ? 'Tình trạng hiệu lực: Tất cả' : st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Type filter pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
            <Filter className="h-3.5 w-3.5" /> Loại văn bản:
          </span>
          {DOC_TYPES.map((type) => {
            const active = selectedType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0B4F8C] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-[#0B4F8C]'
                }`}
              >
                {type}
              </button>
            );
          })}
          {(searchTerm ||
            selectedType !== 'Tất cả' ||
            selectedStatus !== 'Tất cả' ||
            selectedAuthority !== 'Tất cả') && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" /> Xóa bộ lọc
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <div className="mt-6 flex items-center justify-between text-sm text-slate-600">
        <span>
          Hiển thị <strong className="text-slate-900">{filteredDocs.length}</strong> /{' '}
          {data.legalDocs.length} văn bản pháp luật
        </span>
      </div>

      {/* Document List */}
      {filteredDocs.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <FileText className="mx-auto h-10 w-10 text-slate-400" />
          <p className="mt-3 text-base font-bold text-slate-800">
            Không tìm thấy văn bản pháp luật phù hợp
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Hãy thử từ khóa khác hoặc bấm xóa bộ lọc để xem toàn bộ danh sách.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-xl bg-[#0B4F8C] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 cursor-pointer"
          >
            Xem tất cả văn bản
          </button>
        </div>
      ) : (
        <div className="mt-4 grid gap-4">
          {filteredDocs.map((doc) => (
            <article
              key={doc.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-blue-300 hover:shadow-md sm:p-6"
            >
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-extrabold text-[#0B4F8C]">
                      {doc.type}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold text-slate-800">
                      Số hiệu: {doc.docNumber}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${getStatusBadge(
                        doc.status
                      )}`}
                    >
                      {doc.status === 'Hết hiệu lực' ? (
                        <AlertCircle className="h-3.5 w-3.5" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      )}
                      {doc.status}
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-extrabold text-slate-900">
                    {doc.title}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{doc.summary}</p>

                  {doc.statusNote && (
                    <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-900">
                      <Info className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                      {doc.statusNote}
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-[#0B4F8C]" />
                      Cơ quan: <strong className="text-slate-700">{doc.authority}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#0B4F8C]" />
                      Ban hành: <strong className="text-slate-700">{doc.issueDate}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      Hiệu lực: <strong className="text-slate-700">{doc.effectiveDate}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      Cập nhật: <strong className="text-slate-700">{doc.lastUpdated}</strong>
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 flex-row gap-2.5 lg:flex-col lg:items-stretch">
                  <button
                    type="button"
                    onClick={() => setActiveDoc(doc)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-[#0B4F8C] transition-colors hover:bg-blue-100 cursor-pointer"
                  >
                    <FileText className="h-4 w-4" />
                    Xem tóm tắt chi tiết
                  </button>
                  <a
                    href={doc.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0B4F8C] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-800"
                  >
                    Xem / Tải văn bản gốc
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Chi tiết văn bản pháp luật"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveDoc(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-blue-100 px-2.5 py-1 text-xs font-extrabold text-[#0B4F8C]">
                  {activeDoc.type}
                </span>
                <span className="font-mono text-xs font-bold text-slate-700">
                  {activeDoc.docNumber}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${getStatusBadge(
                    activeDoc.status
                  )}`}
                >
                  {activeDoc.status}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
                aria-label="Đóng chi tiết văn bản"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3 className="mt-4 text-xl font-extrabold text-slate-900">{activeDoc.title}</h3>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-4 text-xs sm:grid-cols-4">
              <div>
                <div className="text-slate-500">Cơ quan ban hành</div>
                <div className="mt-0.5 font-bold text-slate-900">{activeDoc.authority}</div>
              </div>
              <div>
                <div className="text-slate-500">Ngày ban hành</div>
                <div className="mt-0.5 font-bold text-slate-900">{activeDoc.issueDate}</div>
              </div>
              <div>
                <div className="text-slate-500">Ngày hiệu lực</div>
                <div className="mt-0.5 font-bold text-slate-900">{activeDoc.effectiveDate}</div>
              </div>
              <div>
                <div className="text-slate-500">Cập nhật dữ liệu</div>
                <div className="mt-0.5 font-bold text-slate-900">{activeDoc.lastUpdated}</div>
              </div>
            </div>

            <div className="mt-5">
              <h4 className="text-sm font-bold text-[#0B4F8C]">Tóm tắt nội dung</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{activeDoc.summary}</p>
            </div>

            {activeDoc.keyPoints.length > 0 && (
              <div className="mt-5">
                <h4 className="text-sm font-bold text-emerald-800">Điểm trọng tâm cần ghi nhớ</h4>
                <ul className="mt-2 space-y-2">
                  {activeDoc.keyPoints.map((pt, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl bg-emerald-50/70 p-3 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/60 p-3.5 text-xs text-slate-600">
              <strong>Nguồn chính thống:</strong> {activeDoc.sourceName}
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Đóng
              </button>
              <a
                href={activeDoc.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B4F8C] px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-800"
              >
                Mở cổng văn bản nhà nước
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
