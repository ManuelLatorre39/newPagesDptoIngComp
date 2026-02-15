import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Clock, MessageCircle, Info } from 'lucide-react'

export default function HorariosInfo({ data, isAdmin, onEdit }) {
  const hasContent = data.horarios || data.telegram || data.infoExtra

  if (!hasContent && !isAdmin) return null

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {(data.horarios || isAdmin) && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              Horarios
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-sans">
              {data.horarios || 'Sin definir'}
            </pre>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {(data.telegram || isAdmin) && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-primary" />
                Telegram
              </CardTitle>
            </CardHeader>
            <CardContent>
              {data.telegram ? (
                <a
                  href={data.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline"
                >
                  Unirse al grupo de Telegram
                </a>
              ) : (
                <p className="text-sm text-muted-foreground">Sin definir</p>
              )}
            </CardContent>
          </Card>
        )}

        {(data.infoExtra || isAdmin) && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Info className="h-4 w-4 text-primary" />
                Información adicional
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                {data.infoExtra || 'Sin información adicional'}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
