import { useParams, Link } from 'react-router'
import { useSubjectData } from '@/hooks/useSubjectData'
import { useAuth } from '@/context/AuthContext'
import { useTheme } from '@/context/ThemeContext'
import { saveSubject } from '@/services/api'
import { COLOR_THEMES, getThemeVars } from '@/lib/colorThemes'
import { toast } from 'sonner'
import { arrayMove } from '@dnd-kit/sortable'
import { ArrowLeft, Save, LogIn, LogOut, Sun, Moon, Palette } from 'lucide-react'
import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import Header from '@/components/sections/Header'
import Docentes from '@/components/sections/Docentes'
import Novedades from '@/components/sections/Novedades'
import HorariosInfo from '@/components/sections/HorariosInfo'
import Parciales from '@/components/sections/Parciales'
import Unidades from '@/components/sections/Unidades'
import TrabajosPracticos from '@/components/sections/TrabajosPracticos'
import Bibliografia from '@/components/sections/Bibliografia'
import LoginModal from '@/components/admin/LoginModal'
import EditSubjectModal from '@/components/admin/EditSubjectModal'
import EditDocenteModal from '@/components/admin/EditDocenteModal'
import EditNovedadModal from '@/components/admin/EditNovedadModal'
import EditUnitModal from '@/components/admin/EditUnitModal'
import EditMaterialModal from '@/components/admin/EditMaterialModal'
import EditTPModal from '@/components/admin/EditTPModal'
import EditParcialModal from '@/components/admin/EditParcialModal'
import EditBibliografiaModal from '@/components/admin/EditBibliografiaModal'
import VideoPlayer from '@/components/sections/VideoPlayer'

export default function SubjectPage() {
  const { subjectId } = useParams()
  const { data, loading, error, refetch, updateData } = useSubjectData(subjectId)
  const { isAdmin, password, logout } = useAuth()
  const { isDark, toggleDark } = useTheme()
  const [loginOpen, setLoginOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  // Modals state
  const [editSubjectOpen, setEditSubjectOpen] = useState(false)
  const [editDocenteOpen, setEditDocenteOpen] = useState(false)
  const [editDocenteIndex, setEditDocenteIndex] = useState(null)
  const [editNovedadOpen, setEditNovedadOpen] = useState(false)
  const [editNovedadIndex, setEditNovedadIndex] = useState(null)
  const [editUnitOpen, setEditUnitOpen] = useState(false)
  const [editUnitIndex, setEditUnitIndex] = useState(null)
  const [editMaterialOpen, setEditMaterialOpen] = useState(false)
  const [editMaterialCtx, setEditMaterialCtx] = useState(null) // { unitIndex, materialIndex }
  const [editTPOpen, setEditTPOpen] = useState(false)
  const [editTPIndex, setEditTPIndex] = useState(null)
  const [editParcialOpen, setEditParcialOpen] = useState(false)
  const [editParcialType, setEditParcialType] = useState(null) // 'fecha' | 'calificacion'
  const [editParcialIndex, setEditParcialIndex] = useState(null)
  const [editBibliografiaOpen, setEditBibliografiaOpen] = useState(false)
  const [editBibliografiaIndex, setEditBibliografiaIndex] = useState(null)
  const [videoOpen, setVideoOpen] = useState(false)
  const [videoUrl, setVideoUrl] = useState('')
  const [videoType, setVideoType] = useState('youtube')
  const [videoTitle, setVideoTitle] = useState('')

  // ─── Helpers de edición ────────────────────────────────────
  const modify = (updater) => {
    updateData(updater)
    setHasChanges(true)
  }

  const handleSave = async () => {
    if (!data || !password) return
    setSaving(true)
    try {
      await saveSubject(subjectId, data, password)
      toast.success('Cambios guardados correctamente.')
      setHasChanges(false)
    } catch (err) {
      toast.error(err.message)
    } finally {
      setSaving(false)
    }
  }

  const openVideo = (url, type, title) => {
    setVideoUrl(url)
    setVideoType(type || 'youtube')
    setVideoTitle(title || 'Video')
    setVideoOpen(true)
  }

  // ─── Color theme ──────────────────────────────────────────
  const themeStyle = useMemo(() => {
    if (!data?.tema) return {}
    return getThemeVars(data.tema, isDark)
  }, [data?.tema, isDark])

  // ─── Loading state ────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8 max-w-4xl space-y-6">
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    )
  }

  // ─── Error state ──────────────────────────────────────────
  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-destructive">Error</h2>
          <p className="text-muted-foreground">{error}</p>
          <div className="flex gap-2 justify-center">
            <Button variant="outline" onClick={refetch}>Reintentar</Button>
            <Link to="/"><Button variant="ghost">Volver al inicio</Button></Link>
          </div>
        </div>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="min-h-screen bg-background" style={themeStyle}>
      {/* Top bar */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 border-b">
        <div className="container mx-auto px-4 max-w-4xl flex items-center justify-between h-14">
          <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Inicio
          </Link>
          <div className="flex items-center gap-2">
            {isAdmin && hasChanges && (
              <Button size="sm" onClick={handleSave} disabled={saving}>
                <Save className="h-4 w-4 mr-1" />
                {saving ? 'Guardando...' : 'Guardar'}
              </Button>
            )}
            <Button variant="ghost" size="icon" onClick={toggleDark} className="h-9 w-9" title={isDark ? 'Modo claro' : 'Modo oscuro'}>
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            {isAdmin ? (
              <Button variant="outline" size="sm" onClick={logout}>
                <LogOut className="h-4 w-4 mr-1" />
                Salir Admin
              </Button>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => setLoginOpen(true)}>
                <LogIn className="h-4 w-4 mr-1" />
                Admin
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Admin: Color theme picker */}
      {isAdmin && (
        <div className="border-b bg-muted/30">
          <div className="container mx-auto px-4 max-w-4xl flex items-center gap-3 h-12">
            <Palette className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Tema:</span>
            <div className="flex items-center gap-1.5">
              {Object.entries(COLOR_THEMES).map(([key, theme]) => (
                <button
                  key={key}
                  onClick={() => modify((prev) => ({ ...prev, tema: key }))}
                  title={theme.label}
                  className={`w-7 h-7 rounded-full border-2 transition-all cursor-pointer hover:scale-110 ${
                    data.tema === key
                      ? 'border-foreground scale-110 ring-2 ring-ring ring-offset-2 ring-offset-background'
                      : 'border-transparent hover:border-muted-foreground/50'
                  }`}
                  style={{ backgroundColor: theme.preview }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="container mx-auto px-4 py-8 max-w-4xl space-y-8">
        <Header
          data={data}
          isAdmin={isAdmin}
          onEdit={() => setEditSubjectOpen(true)}
        />

        <Novedades
          novedades={data.novedades || []}
          isAdmin={isAdmin}
          onAdd={() => { setEditNovedadIndex(null); setEditNovedadOpen(true) }}
          onEdit={(i) => { setEditNovedadIndex(i); setEditNovedadOpen(true) }}
          onDelete={(i) => {
            modify((prev) => ({
              ...prev,
              novedades: prev.novedades.filter((_, idx) => idx !== i),
            }))
          }}
        />

        <Docentes
          docentes={data.docentes || []}
          isAdmin={isAdmin}
          onAdd={() => { setEditDocenteIndex(null); setEditDocenteOpen(true) }}
          onEdit={(i) => { setEditDocenteIndex(i); setEditDocenteOpen(true) }}
          onDelete={(i) => {
            modify((prev) => ({
              ...prev,
              docentes: prev.docentes.filter((_, idx) => idx !== i),
            }))
          }}
        />

        <HorariosInfo
          data={data}
          isAdmin={isAdmin}
          onEdit={() => setEditSubjectOpen(true)}
        />

        <Parciales
          parciales={data.parciales || { fechas: [], calificaciones: [] }}
          isAdmin={isAdmin}
          onAddFecha={() => { setEditParcialType('fecha'); setEditParcialIndex(null); setEditParcialOpen(true) }}
          onEditFecha={(i) => { setEditParcialType('fecha'); setEditParcialIndex(i); setEditParcialOpen(true) }}
          onDeleteFecha={(i) => {
            modify((prev) => ({
              ...prev,
              parciales: {
                ...prev.parciales,
                fechas: prev.parciales.fechas.filter((_, idx) => idx !== i),
              },
            }))
          }}
          onAddCalificacion={() => { setEditParcialType('calificacion'); setEditParcialIndex(null); setEditParcialOpen(true) }}
          onEditCalificacion={(i) => { setEditParcialType('calificacion'); setEditParcialIndex(i); setEditParcialOpen(true) }}
          onDeleteCalificacion={(i) => {
            modify((prev) => ({
              ...prev,
              parciales: {
                ...prev.parciales,
                calificaciones: prev.parciales.calificaciones.filter((_, idx) => idx !== i),
              },
            }))
          }}
        />

        <Unidades
          unidades={data.unidades || []}
          isAdmin={isAdmin}
          onAddUnit={() => { setEditUnitIndex(null); setEditUnitOpen(true) }}
          onEditUnit={(i) => { setEditUnitIndex(i); setEditUnitOpen(true) }}
          onDeleteUnit={(i) => {
            modify((prev) => ({
              ...prev,
              unidades: prev.unidades.filter((_, idx) => idx !== i),
            }))
          }}
          onAddMaterial={(unitIdx) => { setEditMaterialCtx({ unitIndex: unitIdx, materialIndex: null }); setEditMaterialOpen(true) }}
          onEditMaterial={(unitIdx, matIdx) => { setEditMaterialCtx({ unitIndex: unitIdx, materialIndex: matIdx }); setEditMaterialOpen(true) }}
          onDeleteMaterial={(unitIdx, matIdx) => {
            modify((prev) => {
              const unidades = [...prev.unidades]
              unidades[unitIdx] = {
                ...unidades[unitIdx],
                materiales: unidades[unitIdx].materiales.filter((_, idx) => idx !== matIdx),
              }
              return { ...prev, unidades }
            })
          }}
          onToggleUnitVisibility={(i) => {
            modify((prev) => {
              const unidades = [...prev.unidades]
              unidades[i] = { ...unidades[i], visible: unidades[i].visible === false ? true : false }
              return { ...prev, unidades }
            })
          }}
          onToggleMaterialVisibility={(unitIdx, matIdx) => {
            modify((prev) => {
              const unidades = [...prev.unidades]
              const unit = { ...unidades[unitIdx] }
              const materiales = [...(unit.materiales || [])]
              materiales[matIdx] = { ...materiales[matIdx], visible: materiales[matIdx].visible === false ? true : false }
              unit.materiales = materiales
              unidades[unitIdx] = unit
              return { ...prev, unidades }
            })
          }}
          onReorderUnits={(oldIdx, newIdx) => {
            modify((prev) => ({
              ...prev,
              unidades: arrayMove(prev.unidades, oldIdx, newIdx),
            }))
          }}
          onReorderMaterials={(unitIdx, oldIdx, newIdx) => {
            modify((prev) => {
              const unidades = [...prev.unidades]
              const unit = { ...unidades[unitIdx] }
              unit.materiales = arrayMove([...(unit.materiales || [])], oldIdx, newIdx)
              unidades[unitIdx] = unit
              return { ...prev, unidades }
            })
          }}
          onPlayVideo={openVideo}
        />

        <TrabajosPracticos
          trabajosPracticos={data.trabajosPracticos || []}
          isAdmin={isAdmin}
          onAdd={() => { setEditTPIndex(null); setEditTPOpen(true) }}
          onEdit={(i) => { setEditTPIndex(i); setEditTPOpen(true) }}
          onDelete={(i) => {
            modify((prev) => ({
              ...prev,
              trabajosPracticos: prev.trabajosPracticos.filter((_, idx) => idx !== i),
            }))
          }}
          onToggleTPVisibility={(i) => {
            modify((prev) => {
              const tps = [...prev.trabajosPracticos]
              tps[i] = { ...tps[i], visible: tps[i].visible === false ? true : false }
              return { ...prev, trabajosPracticos: tps }
            })
          }}
          onToggleTPMaterialVisibility={(tpIdx, matIdx) => {
            modify((prev) => {
              const tps = [...prev.trabajosPracticos]
              const tp = { ...tps[tpIdx] }
              const materiales = [...(tp.materiales || [])]
              materiales[matIdx] = { ...materiales[matIdx], visible: materiales[matIdx].visible === false ? true : false }
              tp.materiales = materiales
              tps[tpIdx] = tp
              return { ...prev, trabajosPracticos: tps }
            })
          }}
          onReorderTPs={(oldIdx, newIdx) => {
            modify((prev) => ({
              ...prev,
              trabajosPracticos: arrayMove(prev.trabajosPracticos, oldIdx, newIdx),
            }))
          }}
          onReorderTPMaterials={(tpIdx, oldIdx, newIdx) => {
            modify((prev) => {
              const tps = [...prev.trabajosPracticos]
              const tp = { ...tps[tpIdx] }
              tp.materiales = arrayMove([...(tp.materiales || [])], oldIdx, newIdx)
              tps[tpIdx] = tp
              return { ...prev, trabajosPracticos: tps }
            })
          }}
        />

        <Bibliografia
          bibliografia={data.bibliografia || []}
          isAdmin={isAdmin}
          onAdd={() => { setEditBibliografiaIndex(null); setEditBibliografiaOpen(true) }}
          onEdit={(i) => { setEditBibliografiaIndex(i); setEditBibliografiaOpen(true) }}
          onDelete={(i) => {
            modify((prev) => ({
              ...prev,
              bibliografia: prev.bibliografia.filter((_, idx) => idx !== i),
            }))
          }}
          onToggleBibVisibility={(i) => {
            modify((prev) => {
              const bib = [...prev.bibliografia]
              bib[i] = { ...bib[i], visible: bib[i].visible === false ? true : false }
              return { ...prev, bibliografia: bib }
            })
          }}
          onReorderBib={(oldIdx, newIdx) => {
            modify((prev) => ({
              ...prev,
              bibliografia: arrayMove(prev.bibliografia, oldIdx, newIdx),
            }))
          }}
        />
      </div>

      {/* ─── Modals ────────────────────────────────────────────── */}
      <LoginModal open={loginOpen} onOpenChange={setLoginOpen} />

      <EditSubjectModal
        open={editSubjectOpen}
        onOpenChange={setEditSubjectOpen}
        data={data}
        subjectId={subjectId}
        onSave={(updated) => modify(() => updated)}
      />

      <EditDocenteModal
        open={editDocenteOpen}
        onOpenChange={setEditDocenteOpen}
        docente={editDocenteIndex !== null ? data.docentes?.[editDocenteIndex] : null}
        onSave={(docente) => {
          modify((prev) => {
            const docentes = [...(prev.docentes || [])]
            if (editDocenteIndex !== null) {
              docentes[editDocenteIndex] = docente
            } else {
              docentes.push(docente)
            }
            return { ...prev, docentes }
          })
        }}
      />

      <EditNovedadModal
        open={editNovedadOpen}
        onOpenChange={setEditNovedadOpen}
        novedad={editNovedadIndex !== null ? data.novedades?.[editNovedadIndex] : null}
        onSave={(novedad) => {
          modify((prev) => {
            const novedades = [...(prev.novedades || [])]
            if (editNovedadIndex !== null) {
              novedades[editNovedadIndex] = novedad
            } else {
              novedades.unshift(novedad)
            }
            return { ...prev, novedades }
          })
        }}
      />

      <EditUnitModal
        open={editUnitOpen}
        onOpenChange={setEditUnitOpen}
        unit={editUnitIndex !== null ? data.unidades?.[editUnitIndex] : null}
        onSave={(unit) => {
          modify((prev) => {
            const unidades = [...(prev.unidades || [])]
            if (editUnitIndex !== null) {
              unidades[editUnitIndex] = { ...unidades[editUnitIndex], ...unit }
            } else {
              unidades.push({ ...unit, numero: unidades.length + 1, materiales: [] })
            }
            return { ...prev, unidades }
          })
        }}
      />

      <EditMaterialModal
        open={editMaterialOpen}
        onOpenChange={setEditMaterialOpen}
        subjectId={subjectId}
        material={
          editMaterialCtx && editMaterialCtx.materialIndex !== null
            ? data.unidades?.[editMaterialCtx.unitIndex]?.materiales?.[editMaterialCtx.materialIndex]
            : null
        }
        onSave={(material) => {
          if (!editMaterialCtx) return
          modify((prev) => {
            const unidades = [...prev.unidades]
            const unit = { ...unidades[editMaterialCtx.unitIndex] }
            const materiales = [...(unit.materiales || [])]
            if (editMaterialCtx.materialIndex !== null) {
              materiales[editMaterialCtx.materialIndex] = material
            } else {
              materiales.push(material)
            }
            unit.materiales = materiales
            unidades[editMaterialCtx.unitIndex] = unit
            return { ...prev, unidades }
          })
        }}
      />

      <EditTPModal
        open={editTPOpen}
        onOpenChange={setEditTPOpen}
        subjectId={subjectId}
        tp={editTPIndex !== null ? data.trabajosPracticos?.[editTPIndex] : null}
        onSave={(tp) => {
          modify((prev) => {
            const tps = [...(prev.trabajosPracticos || [])]
            if (editTPIndex !== null) {
              tps[editTPIndex] = tp
            } else {
              tps.push(tp)
            }
            return { ...prev, trabajosPracticos: tps }
          })
        }}
      />

      <EditParcialModal
        open={editParcialOpen}
        onOpenChange={setEditParcialOpen}
        type={editParcialType}
        item={
          editParcialType === 'fecha'
            ? data.parciales?.fechas?.[editParcialIndex]
            : data.parciales?.calificaciones?.[editParcialIndex]
        }
        onSave={(item) => {
          modify((prev) => {
            const parciales = { ...prev.parciales }
            if (editParcialType === 'fecha') {
              const fechas = [...(parciales.fechas || [])]
              if (editParcialIndex !== null) fechas[editParcialIndex] = item
              else fechas.push(item)
              parciales.fechas = fechas
            } else {
              const calificaciones = [...(parciales.calificaciones || [])]
              if (editParcialIndex !== null) calificaciones[editParcialIndex] = item
              else calificaciones.push(item)
              parciales.calificaciones = calificaciones
            }
            return { ...prev, parciales }
          })
        }}
      />

      <EditBibliografiaModal
        open={editBibliografiaOpen}
        onOpenChange={setEditBibliografiaOpen}
        item={editBibliografiaIndex !== null ? data.bibliografia?.[editBibliografiaIndex] : null}
        onSave={(item) => {
          modify((prev) => {
            const bib = [...(prev.bibliografia || [])]
            if (editBibliografiaIndex !== null) bib[editBibliografiaIndex] = item
            else bib.push(item)
            return { ...prev, bibliografia: bib }
          })
        }}
      />

      <VideoPlayer
        open={videoOpen}
        onOpenChange={setVideoOpen}
        url={videoUrl}
        videoType={videoType}
        title={videoTitle}
      />
    </div>
  )
}
