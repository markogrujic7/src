// 1. Domain klase
// 2. DTO
// 3. Service + Interface
// 4. Registracija u Startup
// 5. Controller
// 6. Testiranje preko Swaggera


// KORACI:

// 1. Domain - napraviti sve klase doctor/pet/assistant
// 2. Service -> Dtos - napraviti klase CreatePet, CreateAppontment...
// 3. Service - Napraviti service i interface
// 4. Infrastructure -> AppDbContext - dodati sve nove klase(public DbSet<Pet> Pets { get; set; })
// 5. Dodaj service u Program.cs ( builder.Services.AddScoped<IPetService, PetService>(); )
// 6. Controleri - 


// Testovi:
// nugetPackage - Exam.Tests - Install-Package Microsoft.EntityFrameworkCore.InMemory -Version 8.0.0



// 📌 Pravilo koje moraš zapamtiti
// Sloj		Šta sme da radi

// Controller	Prima HTTP zahtev, validira DTO, poziva servis
// Service		SVA poslovna logika, filtriranje, validacije
// DbContext	Samo pristup bazi






//Drop-Database
//Add-Migration InitialCreate
//Update-Database