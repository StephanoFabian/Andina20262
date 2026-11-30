package pe.edu.upc.demosm2.serviceimplements;

import pe.edu.upc.demosm2.entities.PerfilAcademico;
import pe.edu.upc.demosm2.repositories.IPerfilAcademicoRepository;
import pe.edu.upc.demosm2.serviceinterfaces.IPerfilAcademicoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PerfilAcademicoServiceImplement implements IPerfilAcademicoService {

    @Autowired
    private IPerfilAcademicoRepository paR;

    @Override
    public List<PerfilAcademico> list() {
        return paR.findAll();
    }

    @Override
    public PerfilAcademico insert(PerfilAcademico pa) {
        return paR.save(pa);
    }

    @Override
    public Optional<PerfilAcademico> listId(Long id) {
        return paR.findById(id);
    }

    @Override
    public void update(PerfilAcademico pa) {
        paR.save(pa);
    }

    @Override
    public void delete(Long id) {
        paR.deleteById(id);
    }

    @Override
    public List<PerfilAcademico> listarPerfilesConNotaMenorA(Double nota) {
        return paR.listarPerfilesConNotaMenorA(nota);
    }
    public java.util.List<Object[]> pagina(String texto,int limite,int desplazamiento) {return paR.pagina(texto,limite,desplazamiento);}
    public long contarPagina(String texto) {return paR.contarPagina(texto);}

    @Override
    public List<PerfilAcademico> listarPorPersona(Long idPersona) {
        return paR.findByPersonaIdPersonaOrderByIdPerfilAcademicoDesc(idPersona);
    }
}
