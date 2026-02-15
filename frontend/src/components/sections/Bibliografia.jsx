import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Pencil, Trash2, Library, ExternalLink } from 'lucide-react'

export default function Bibliografia({ bibliografia, isAdmin, onAdd, onEdit, onDelete }) {
  if (!bibliografia.length && !isAdmin) return null

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Library className="h-5 w-5 text-primary" />
            Apuntes y Bibliografía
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
        <div className="space-y-3">
          {bibliografia.map((item, i) => {
            const hasLinks = item.enlaces && item.enlaces.length > 0
            return (
              <div key={i} className="flex items-start justify-between py-2 group">
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline inline-flex items-center gap-1"
                      >
                        {item.titulo}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      item.titulo
                    )}
                  </p>
                  {item.autor && (
                    <p className="text-xs text-muted-foreground">{item.autor}</p>
                  )}
                  {/* Enlaces adicionales */}
                  {hasLinks && (
                    <div className="mt-1.5 space-y-0.5">
                      {item.enlaces.map((link, k) => (
                        <a
                          key={k}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                        >
                          <ExternalLink className="h-3 w-3" />
                          {link.nombre}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
                {isAdmin && (
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onEdit(i)}>
                      <Pencil className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => onDelete(i)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
