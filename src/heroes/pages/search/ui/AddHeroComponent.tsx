import { Button } from '@/components/ui/button'
import { DialogHeader } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@radix-ui/react-dialog'
import { Label } from '@radix-ui/react-label'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@radix-ui/react-select'
import { Plus } from 'lucide-react'
import React from 'react'

export const AddHeroComponent = () => {
  return (

    <div>
          <Dialog  >
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add Hero
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Hero</DialogTitle>
                <DialogDescription>Create a new superhero profile with their details and abilities.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Real Name</Label>
                  <Input
                    id="name"
                    // value={}
                    
                    placeholder="e.g., Peter Parker"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="alias">Hero Alias</Label>
                  <Input
                    id="alias"
                    // value={}
                    // onChange={(e) => })}
                    placeholder="e.g., Spider-Man"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="powers">Powers (comma-separated)</Label>
                  <Input
                    id="powers"
                    // value={}
                    // onChange={(e) =>}
                    placeholder="e.g., Super Strength, Flight, Heat Vision"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="team">Team</Label>
                  {/* <Select value={} onValueChange={(value) => )}> */}
                    <SelectTrigger>
                      <SelectValue placeholder="Select a team" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Justice League">Justice League</SelectItem>
                      <SelectItem value="Avengers">Avengers</SelectItem>
                      <SelectItem value="X-Men">X-Men</SelectItem>
                      <SelectItem value="Fantastic Four">Fantastic Four</SelectItem>
                      <SelectItem value="Teen Titans">Teen Titans</SelectItem>
                      <SelectItem value="Solo">Solo</SelectItem>
                    </SelectContent>
                  {/* </Select> */}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="strength">Strength Level (1-10)</Label>
                  <Input
                    id="strength"
                    type="number"
                    min="1"
                    max="10"
                    // value={newHero.strength}
                    // onChange={(e) => setNewHero({ ...newHero, strength: Number.parseInt(e.target.value) || 5 })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    // value={newHero.description}
                    // onChange={(e) => setNewHero({ ...newHero, description: e.target.value })}
                    placeholder="Brief description of the hero..."
                    rows={3}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" >
                  Cancel
                </Button>
                <Button >Add Hero</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
  )
}
