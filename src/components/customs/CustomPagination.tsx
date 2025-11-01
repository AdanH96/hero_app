import { Button } from '../ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Props{
    totalPages: number,
    currentPage : number,
    onPageChanged: (newPage:number)=>void
}


export const CustomPagination = ({totalPages, currentPage, onPageChanged}:Props) => {

    
  return (
     <div className="flex items-center justify-center space-x-2">
          <Button onClick = {()=>onPageChanged(currentPage-1)}variant="outline" size="sm" disabled = {currentPage === 1}>
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
            {
                Array.from({length: totalPages}).map((_, index) => (
                    <Button  onClick = {()=> onPageChanged(index + 1)} key={index} variant={currentPage === index + 1 ? 'default' : 'outline'} size="sm">
                        {index + 1}
                    </Button>
                ))
            }

          <Button onClick = {()=> onPageChanged(currentPage + 1)}variant="outline" size="sm" disabled = {currentPage === totalPages}>
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
  )
}
