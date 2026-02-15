import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Pencil, Trash2, FolderOpen, FileText, ExternalLink, Link as LinkIcon } from 'lucide-react'

export default function TrabajosPracticos({ trabajosPracticos, isAdmin, onAdd, onEdit, onDelete }) {
  if (!trabajosPracticos.length && !isAdmin) return null

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <FolderOpen className="h-5 w-5 text-primary" />
            Trabajos Prácticos
          </CardTitle>
          {isAdmin && (
            <Button variant="outline" size="sm" onClick={onAdd}>
              <Plus className="h-4 w-4 mr-1" />
              Agregar TP
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {trabajosPracticos.map((tp, i) => (
            <div key={i} className="p-3 rounded-lg bg-muted/50 group">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-sm">{tp.nombre}</h4>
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
              {tp.materiales?.length > 0 ? (
                <div className="space-y-2">
                  {tp.materiales.map((mat, j) => {
                    const hasLinks = mat.enlaces && mat.enlaces.length > 0
                    return (
                      <div key={j}>
                        <a
                          href={mat.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-primary hover:underline bg-background px-2 py-1 rounded"
                        >
                          <FileText className="h-3 w-3" />
                          {mat.nombre}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        {/* Enlaces adicionales */}
                        {hasLinks && (
                          <div className="ml-6 mt-1 space-y-0.5">
                            {mat.enlaces.map((link, k) => (
                              <a
                                key={k}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                              >
                                <LinkIcon className="h-3 w-3" />
                                {link.nombre}
                                <ExternalLink className="h-2.5 w-2.5" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">Sin materiales.</p>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
