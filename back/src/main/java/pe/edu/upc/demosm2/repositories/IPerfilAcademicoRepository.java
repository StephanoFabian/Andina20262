package pe.edu.upc.demosm2.repositories;

import pe.edu.upc.demosm2.entities.PerfilAcademico;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IPerfilAcademicoRepository extends JpaRepository<PerfilAcademico, Long> {

    // Perfiles con nota menor a la indicada (para saber a quién apoyar), de la nota más baja a la más alta
    @Query(value = """
            SELECT *
            FROM perfil_academico
            WHERE notaspa < :nota
            ORDER BY notaspa ASC
            """, nativeQuery = true)
    List<PerfilAcademico> listarPerfilesConNotaMenorA(@Param("nota") Double nota);

    // Perfiles de una persona (pantalla «Mi perfil»)
    List<PerfilAcademico> findByPersonaIdPersonaOrderByIdPerfilAcademicoDesc(Long idPersona);
    @Query(value="SELECT t.id_perfil_academico,t.detallepa,t.notaspa,t.id_persona,TRIM(CONCAT(p.nombres_persona,' ',p.apellidos_persona)) FROM perfil_academico t LEFT JOIN persona p ON p.id_persona=t.id_persona WHERE (:texto = '%' OR LOWER(t.detallepa) LIKE :texto ESCAPE '!') ORDER BY t.id_perfil_academico LIMIT :limite OFFSET :desplazamiento",nativeQuery=true)
    java.util.List<Object[]> pagina(@Param("texto") String texto,@Param("limite") int limite,@Param("desplazamiento") int desplazamiento);
    @Query(value="SELECT COUNT(*) FROM perfil_academico t WHERE (:texto = '%' OR LOWER(t.detallepa) LIKE :texto ESCAPE '!')",nativeQuery=true)
    long contarPagina(@Param("texto") String texto);
}
