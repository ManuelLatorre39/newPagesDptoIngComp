import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Pencil, Trash2, Users, Mail } from 'lucide-react'

export default function Docentes({ docentes, isAdmin, onAdd, onEdit, onDelete }) {
  if (!docentes.length && !isAdmin) return null

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Docentes
          </CardTitle>
          {isAdmin && (
            <Button variant="outline" size="sm" onClick={onAdd}>
              <Plus className="h-4 w-4 mr-1" />
              Agregar
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2">
          {docentes.map((docente, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 group">
              <div>
                <p className="font-medium text-sm">{docente.nombre}</p>
                {docente.cargo && (
                  <p className="text-xs text-muted-foreground">{docente.cargo}</p>
                )}
                {docente.email && (
                  <a
                    href={`mailto:${docente.email}`}
                    className="text-xs text-primary hover:underline inline-flex items-center gap-1 mt-1"
                  >
                    <Mail className="h-3 w-3" />
                    {docente.email}
                  </a>
                )}
              </div>
              {isAdmin && (
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onEdit(i)}>
                    <Pencil className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => onDelete(i)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
