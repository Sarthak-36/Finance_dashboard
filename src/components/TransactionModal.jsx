function Field({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <label className="flex flex-col gap-2 text-sm text-slate-600">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 focus:bg-white"
      />
    </label>
  )
}

function TransactionModal({ isOpen, draft, editingId, onClose, onDraftChange, onSave }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 px-4 py-10 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-[1.75rem] bg-white p-6 shadow-2xl shadow-slate-950/30">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-500">Admin action</p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-950">
              {editingId ? 'Edit transaction' : 'Add transaction'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-500 transition hover:border-slate-950 hover:text-slate-950"
          >
            Close
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field
            label="Title"
            value={draft.title}
            onChange={(value) => onDraftChange('title', value)}
            placeholder="Transaction title"
          />
          <Field
            label="Category"
            value={draft.category}
            onChange={(value) => onDraftChange('category', value)}
            placeholder="Category"
          />
          <Field
            label="Date"
            value={draft.date}
            type="date"
            onChange={(value) => onDraftChange('date', value)}
          />
          <Field
            label="Amount"
            value={draft.amount}
            type="number"
            onChange={(value) => onDraftChange('amount', value)}
            placeholder="0"
          />
          <label className="flex flex-col gap-2 text-sm text-slate-600">
            Type
            <select
              value={draft.type}
              onChange={(event) => onDraftChange('type', event.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 focus:bg-white"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
          <Field
            label="Note"
            value={draft.note}
            onChange={(value) => onDraftChange('note', value)}
            placeholder="Optional note"
          />
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onSave}
            className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Save transaction
          </button>
        </div>
      </div>
    </div>
  )
}

export default TransactionModal
