import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Plus, Trash2 } from 'lucide-react'

export default function EditUnitModal({ open, onOpenChange, unit, onSave }) {
  const [form, setForm] = useState({ titulo: '', temas: [] })

  useEffect(() => {
    if (open) {
      setForm(
        unit
          ? { titulo: unit.titulo || '', temas: unit.temas ? [...unit.temas] : [] }
          : { titulo: '', temas: [] }
      )
    }
  }, [unit, open])

  const addTema = () => {
    setForm((prev) => ({ ...prev, temas: [...prev.temas, ''] }))
  }

  const removeTema = (i) => {
    setForm((prev) => ({ ...prev, temas: prev.temas.filter((_, idx) => idx !== i) }))
  }

  const updateTema = (i, value) => {
    setForm((prev) => {
      const temas = [...prev.temas]
      temas[i] = value
      return { ...prev, temas }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.titulo.trim()) return
    onSave({ titulo: form.titulo, temas: form.temas.filter((t) => t.trim()) })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <DialogTitle>{unit ? 'Editar Unidad' : 'Agregar Unidad'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="u-titulo">Título</Label>
            <Input id="u-titulo" value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} required />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Temas</Label>
              <Button type="button" variant="ghost" size="sm" onClick={addTema}>
                <Plus className="h-3 w-3 mr-1" /> Agregar tema
              </Button>
            </div>
            {form.temas.map((tema, i) => (
              <div key={i} className="flex gap-2">
                <Input value={tema} onChange={(e) => updateTema(i, e.target.value)} placeholder={`Tema ${i + 1}`} className="flex-1" />
                <Button type="button" variant="ghost" size="icon" className="text-destructive" onClick={() => removeTema(i)}>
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
