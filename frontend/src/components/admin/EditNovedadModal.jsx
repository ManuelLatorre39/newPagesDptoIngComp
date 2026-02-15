import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Plus, Trash2 } from 'lucide-react'

export default function EditNovedadModal({ open, onOpenChange, novedad, onSave }) {
  const [form, setForm] = useState({ fecha: '', texto: '', links: [] })

  useEffect(() => {
    if (open) {
      setForm(
        novedad
          ? { ...novedad, links: novedad.links ? [...novedad.links] : [] }
          : { fecha: new Date().toISOString().split('T')[0], texto: '', links: [] }
      )
    }
  }, [novedad, open])

  const addLink = () => {
    setForm((prev) => ({ ...prev, links: [...prev.links, { nombre: '', url: '' }] }))
  }

  const removeLink = (i) => {
    setForm((prev) => ({ ...prev, links: prev.links.filter((_, idx) => idx !== i) }))
  }

  const updateLink = (i, field, value) => {
    setForm((prev) => {
      const links = [...prev.links]
      links[i] = { ...links[i], [field]: value }
      return { ...prev, links }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.texto.trim()) return
    onSave(form)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <DialogTitle>{novedad ? 'Editar Novedad' : 'Agregar Novedad'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="n-fecha">Fecha</Label>
            <Input id="n-fecha" type="date" value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="n-texto">Texto</Label>
            <Textarea id="n-texto" value={form.texto} onChange={(e) => setForm({ ...form, texto: e.target.value })} rows={3} required />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Links</Label>
              <Button type="button" variant="ghost" size="sm" onClick={addLink}>
                <Plus className="h-3 w-3 mr-1" /> Agregar link
              </Button>
            </div>
            {form.links.map((link, i) => (
              <div key={i} className="flex gap-2 items-end">
                <div className="flex-1">
                  <Input placeholder="Nombre" value={link.nombre} onChange={(e) => updateLink(i, 'nombre', e.target.value)} />
                </div>
                <div className="flex-1">
                  <Input placeholder="URL" value={link.url} onChange={(e) => updateLink(i, 'url', e.target.value)} />
                </div>
                <Button type="button" variant="ghost" size="icon" className="h-10 w-10 text-destructive" onClick={() => removeLink(i)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button type="submit">Guardar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
