'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase-client'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Medal, Trophy, Crown } from 'lucide-react'

interface LeaderboardUser {
    user_id: string
    username: string
    avatar_url: string
    total_xp: number
    rank: number
}

export function Leaderboard() {
    const [users, setUsers] = useState<LeaderboardUser[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchLeaderboard() {
            try {
                // We will query the view we created. 
                // Note: Views might need to be accessed via .from('leaderboard_view')
                // Or via a function. Let's try selecting from the view.

                const { data, error } = await supabase
                    .from('leaderboard_view')
                    .select('*')
                    .limit(10)

                if (error) {
                    console.error('Error fetching leaderboard:', error)
                    return
                }

                if (data) {
                    // View already sorts by XP DESC, so we just add rank index
                    const rankedUsers = data.map((u: any, index: number) => ({
                        user_id: u.user_id,
                        username: u.username || 'Usuario Anónimo',
                        avatar_url: u.avatar_url,
                        total_xp: u.total_xp,
                        rank: index + 1
                    }))
                    setUsers(rankedUsers)
                }
            } catch (err) {
                console.error('Unexpected error:', err)
            } finally {
                setLoading(false)
            }
        }

        fetchLeaderboard()
    }, [])

    if (loading) {
        return <div className="text-center p-8">Cargando ranking...</div>
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-yellow-500" />
                    Top Estudiantes
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {users.length === 0 ? (
                    <p className="text-center text-muted-foreground">Aún no hay datos en el ranking.</p>
                ) : (
                    users.map((user) => (
                        <div
                            key={user.user_id}
                            className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                        >
                            <div className="flex items-center gap-4">
                                <div className="flex items-center justify-center w-8 h-8 font-bold text-muted-foreground">
                                    {user.rank === 1 && <Crown className="w-6 h-6 text-yellow-400 fill-yellow-400" />}
                                    {user.rank === 2 && <Medal className="w-6 h-6 text-slate-300" />}
                                    {user.rank === 3 && <Medal className="w-6 h-6 text-amber-600" />}
                                    {user.rank > 3 && <span>#{user.rank}</span>}
                                </div>

                                <Avatar className="w-10 h-10 border">
                                    <AvatarImage src={user.avatar_url} />
                                    <AvatarFallback>{user.username.substring(0, 2).toUpperCase()}</AvatarFallback>
                                </Avatar>

                                <div>
                                    <p className="font-semibold text-sm">{user.username}</p>
                                    <p className="text-xs text-muted-foreground">{user.total_xp} XP</p>
                                </div>
                            </div>

                            <div className="text-right">
                                {/* Could add Level here if available in view */}
                            </div>
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    )
}
