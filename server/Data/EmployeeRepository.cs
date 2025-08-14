using System.Formats.Asn1;
using Microsoft.EntityFrameworkCore;

namespace crud_dotnet_api.Data
{
    public class EmployeeRepository
    {
        private readonly AppDbContext _appDbContext;

        public EmployeeRepository(AppDbContext appDbContext)
        {
            _appDbContext = appDbContext;
        }

        // Add Employee
        public async Task AddEmployeeAsync(Employee employee)
        {
            await _appDbContext.Set<Employee>().AddAsync(employee);
            await _appDbContext.SaveChangesAsync();
        }

        // Get all employee
        public async Task<List<Employee>> GetAllEmployeeAsync()
        {
            return await _appDbContext.Employees.ToListAsync();
        }


        // Get Employee by id
        public async Task<Employee> GetEmployeeByIdAsync(int id)
        {
            return await _appDbContext.Employees.FindAsync(id);
        }

        // Update Employee Details
        public async Task UpdateEmployeeAsync(int id, Employee model)
        {

            // Pehle employee ko fetch karenge
            var employee = await _appDbContext.Employees.FindAsync(id);

            // Agar employee exist hi nhi karta toh error throw karega
            if (employee == null)
            {
                throw new Exception("Employee Not Found");
            }

            // Agar exist karta hai toh old employee ke jagah new employee values ko update karega
            employee.Name = model.Name;
            employee.Phone = model.Phone;
            // employee.Email = model.Email;    Suppose hamne email ko readyonly hi rakha hai
            employee.Age = model.Age;
            employee.Salary = model.Salary;
            await _appDbContext.SaveChangesAsync();
        }

        // Delete Employee
        public async Task DeleteEmployeeAsync(int id)
        {
            var employee = await _appDbContext.Employees.FindAsync(id);

            if (employee == null)
            {
                throw new Exception("Employee Not Found");
            }
            _appDbContext.Employees.Remove(employee);
            await _appDbContext.SaveChangesAsync();
        }
    }
}