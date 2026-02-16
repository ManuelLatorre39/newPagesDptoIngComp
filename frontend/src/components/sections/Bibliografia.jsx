import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Pencil, Trash2, Library, ExternalLink, Eye, EyeOff, GripVertical } from 'lucide-react'
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

function SortableItem({ id, children, className }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }
  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className={`${className || ''}${isDragging ? ' opacity-50 z-10 relative' : ''}`}
    >
      {children(listeners)}
    </div>
  )
}

export default function Bibliografia({ bibliografia, isAdmin, onAdd, onEdit, onDelete, onToggleBibVisibility, onReorderBib }) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  // Filter hidden items for non-admin users
  const visibleBib = isAdmin ? bibliografia : bibliografia.filter((b) => b.visible !== false)

  if (!visibleBib.length && !isAdmin) return null

  // Map visible index to original index
  const getOriginalIndex = (visibleIdx) => {
    if (isAdmin) return visibleIdx
    let count = -1
    for (let i = 0; i < bibliografia.length; i++) {
      if (bibliografia[i].visible !== false) count++
      if (count === visibleIdx) return i
    }
    return visibleIdx
  }

  const bibIds = visibleBib.map((_, vi) => `bib-${getOriginalIndex(vi)}`)

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIdx = parseInt(String(active.id).replace('bib-', ''))
    const newIdx = parseInt(String(over.id).replace('bib-', ''))
    onReorderBib?.(oldIdx, newIdx)
  }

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
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={bibIds} strategy={verticalListSortingStrategy}>
            <div className="space-y-3">
              {visibleBib.map((item, vi) => {
                const i = getOriginalIndex(vi)
                const bibHidden = item.visible === false
                const hasLinks = item.enlaces && item.enlaces.length > 0
                return (
                  <SortableItem key={bibIds[vi]} id={bibIds[vi]} className={`flex items-start justify-between py-2 group${bibHidden ? ' opacity-50' : ''}`}>
                    {(dragListeners) => (
                      <>
                        <div className="flex items-start gap-1 flex-1">
                          {isAdmin && (
                            <div {...dragListeners} className="cursor-grab active:cursor-grabbing p-0.5 text-muted-foreground hover:text-foreground touch-none mt-0.5">
                              <GripVertical className="h-4 w-4" />
                            </div>
                          )}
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
                              {isAdmin && bibHidden && (
                                <Badge variant="outline" className="text-xs text-muted-foreground ml-2">Oculto</Badge>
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
                        </div>
                        {isAdmin && (
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className={`h-7 w-7${bibHidden ? ' text-muted-foreground' : ''}`}
                              onClick={() => onToggleBibVisibility(i)}
                              title={bibHidden ? 'Mostrar' : 'Ocultar'}
                            >
                              {bibHidden ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                            </Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onEdit(i)}>
                              <Pencil className="h-3 w-3" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => onDelete(i)}>
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        )}
                      </>
                    )}
                  </SortableItem>
                )
              })}
            </div>
          </SortableContext>
        </DndContext>
      </CardContent>
    </Card>
  )
}
