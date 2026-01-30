import { Upload_File } from '../Upload_File'
import { Button } from './button'
import { Card, CardContent, CardFooter, CardTitle } from './card'

interface props {
    titre :string,
    Desc :string,
    // Add: () => void,
    // Delete : () => void,
}

export default function Doc_Card({ titre,Desc}:props) {
  return (
<Card className='flex gap-4'> 
<div className='flex flex-col gap-3'>
    <CardTitle>
    {titre}
    </CardTitle>
    <CardContent>
        {Desc}
    </CardContent>
</div>
<CardFooter>

<Upload_File button_title="Ajouter / Remplacer" />

<Button>
    Supprimer
</Button>

</CardFooter>
       </Card>
  )
}
