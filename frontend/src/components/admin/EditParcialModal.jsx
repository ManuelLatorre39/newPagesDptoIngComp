import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function EditParcialModal({ open, onOpenChange, type, item, onSave }) {
  const [form, setForm] = useState({ nombre: '', fecha: '', url: '' })

  useEffect(() => {
    if (open) {
      if (item) {
        setForm({ ...item })
      } else {
        setForm(
          type === 'fecha'
            ? { nombre: '', fecha: '' }
            : { nombre: '', url: '' }
        )
      }
    }
  }, [item, type, open])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.nombre.trim()) return
    onSave(form)
    onOpenChange(false)
  }

  const isFecha = type === 'fecha'

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <DialogTitle>
            {item ? 'Editar' : 'Agregar'} {isFecha ? 'Fecha de Examen' : 'Calificación'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="p-nombre">Nombre</Label>
            <Input id="p-nombre" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder={isFecha ? 'Primer Parcial' : 'Notas Parcial 1'} required />
          </div>
          {isFecha ? (
            <div className="space-y-2">
              <Label htmlFor="p-fecha">Fecha</Label>
              <Input id="p-fecha" type="date" value={form.fecha || ''} onChange={(e) => setForm({ ...form, fecha: e.target.value })} required />
            </div>
          ) : (
            <div className="space-y-2">
              <Label htmlFor="p-url">URL del archivo</Label>
              <Input id="p-url" value={form.url || ''} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="/files/so/notas_p1.pdf" required />
            </div>
          )}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button type="submit">Guardar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
