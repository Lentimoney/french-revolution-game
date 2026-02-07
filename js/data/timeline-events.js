// Timeline Events Data
// Key events for each era, displayed on the vertical timeline
window.FrenchGame.timelineEvents = [
    // --- Era 1: The Ancien Regime and the Crisis (1774-1789) ---
    { year: 1774, eraId: 1, title: "Louis XVI Ascends the Throne", description: "The 19-year-old Louis XVI becomes King of France, inheriting a nation deep in debt.", type: "major" },
    { year: 1776, eraId: 1, title: "France Supports American Revolution", description: "France secretly begins supplying money and weapons to the American rebels against Britain.", type: "minor" },
    { year: 1778, eraId: 1, title: "Franco-American Alliance", description: "France formally enters the American War of Independence, further straining its finances.", type: "minor" },
    { year: 1783, eraId: 1, title: "Treaty of Paris", description: "The American Revolution ends. France helped win independence for America but is nearly bankrupt.", type: "minor" },
    { year: 1785, eraId: 1, title: "The Diamond Necklace Affair", description: "A fraud scandal involving a diamond necklace destroys the already tarnished reputation of Queen Marie Antoinette.", type: "minor" },
    { year: 1786, eraId: 1, title: "Calonne Proposes Tax Reform", description: "Finance Minister Calonne warns Louis XVI that France faces financial ruin and proposes taxing the nobility. He is dismissed.", type: "minor" },
    { year: 1787, eraId: 1, title: "Assembly of Notables", description: "Louis XVI summons the Assembly of Notables to approve tax reforms. The privileged classes refuse.", type: "minor" },
    { year: 1788, eraId: 1, title: "Parlements Resist, Harvests Fail", description: "The parlements block royal reforms. A devastating hailstorm and harsh winter cause bread prices to soar.", type: "major" },
    { year: 1789, eraId: 1, title: "Estates-General Convened", description: "Louis XVI summons the Estates-General for the first time since 1614. France stands on the brink of revolution.", type: "major" },
    { year: 1789, eraId: 1, title: "Sieyes Publishes 'What Is the Third Estate?'", description: "Sieyes\u2019s explosive pamphlet argues the Third Estate is the true nation of France.", type: "minor" },

    // --- Era 2: The Revolution Begins (1789-1791) ---
    { year: 1789, eraId: 2, title: "Tennis Court Oath", description: "The Third Estate, locked out of their hall, swears not to disband until France has a constitution.", type: "major" },
    { year: 1789, eraId: 2, title: "Storming of the Bastille", description: "A Parisian crowd storms the Bastille fortress-prison on July 14. The Revolution has begun.", type: "major" },
    { year: 1789, eraId: 2, title: "The Great Fear", description: "Panic sweeps the French countryside. Peasants attack aristocratic ch\u00E2teaux and burn feudal records.", type: "minor" },
    { year: 1789, eraId: 2, title: "Abolition of Feudalism", description: "On the night of August 4, the National Assembly abolishes feudal privileges in a dramatic all-night session.", type: "major" },
    { year: 1789, eraId: 2, title: "Declaration of the Rights of Man", description: "The Assembly adopts the Declaration of the Rights of Man and of the Citizen, proclaiming liberty and equality.", type: "major" },
    { year: 1789, eraId: 2, title: "Women\u2019s March on Versailles", description: "Thousands of Parisian women march to Versailles and force the royal family to return to Paris.", type: "major" },
    { year: 1790, eraId: 2, title: "Civil Constitution of the Clergy", description: "The Assembly places the Catholic Church under state control, dividing France between supporters and opponents.", type: "minor" },
    { year: 1790, eraId: 2, title: "F\u00EAte de la F\u00E9d\u00E9ration", description: "A massive national celebration on July 14, 1790, marks the first anniversary of the Bastille\u2019s fall.", type: "minor" },
    { year: 1791, eraId: 2, title: "Flight to Varennes", description: "Louis XVI and his family attempt to flee France but are recognised and brought back to Paris under guard.", type: "major" },
    { year: 1791, eraId: 2, title: "Constitution of 1791", description: "France becomes a constitutional monarchy. Louis XVI reluctantly accepts the new constitution.", type: "major" },

    // --- Era 3: Republic and Terror (1792-1794) ---
    { year: 1792, eraId: 3, title: "War Declared on Austria", description: "France declares war on Austria, beginning two decades of nearly continuous European warfare.", type: "major" },
    { year: 1792, eraId: 3, title: "Storming of the Tuileries", description: "A Parisian mob storms the Tuileries Palace. The monarchy is effectively overthrown.", type: "major" },
    { year: 1792, eraId: 3, title: "September Massacres", description: "Mobs break into Paris prisons and murder over a thousand prisoners, including priests and political detainees.", type: "minor" },
    { year: 1792, eraId: 3, title: "The Republic Proclaimed", description: "The National Convention abolishes the monarchy and declares France a republic on September 22.", type: "major" },
    { year: 1793, eraId: 3, title: "Execution of Louis XVI", description: "Louis XVI is guillotined on January 21, shocking Europe and uniting foreign powers against France.", type: "major" },
    { year: 1793, eraId: 3, title: "Committee of Public Safety", description: "The Convention creates the Committee of Public Safety, which becomes the de facto government under Robespierre.", type: "major" },
    { year: 1793, eraId: 3, title: "Assassination of Marat", description: "Radical journalist Jean-Paul Marat is stabbed to death in his bath by Charlotte Corday.", type: "minor" },
    { year: 1793, eraId: 3, title: "Lev\u00E9e en Masse", description: "France introduces mass conscription, putting the entire nation on a war footing and fielding huge armies.", type: "minor" },
    { year: 1793, eraId: 3, title: "Execution of Marie Antoinette", description: "The former queen is guillotined on October 16 after a show trial.", type: "major" },
    { year: 1794, eraId: 3, title: "Festival of the Supreme Being", description: "Robespierre stages an elaborate public festival to promote his new deistic religion, alarming many.", type: "minor" },

    // --- Era 4: Thermidor and the Directory (1794-1799) ---
    { year: 1794, eraId: 4, title: "Fall of Robespierre (9 Thermidor)", description: "Robespierre is overthrown by his colleagues and guillotined the next day. The Terror ends.", type: "major" },
    { year: 1794, eraId: 4, title: "Thermidorian Reaction", description: "The Convention rolls back the Terror\u2019s radical policies. Political prisoners are released.", type: "minor" },
    { year: 1795, eraId: 4, title: "Constitution of Year III", description: "A new constitution creates the Directory \u2014 a five-man executive committee \u2014 as France\u2019s government.", type: "minor" },
    { year: 1795, eraId: 4, title: "Napoleon\u2019s \u2018Whiff of Grapeshot\u2019", description: "Napoleon Bonaparte uses cannon fire to crush a royalist uprising in Paris, saving the Directory.", type: "major" },
    { year: 1796, eraId: 4, title: "Napoleon\u2019s Italian Campaign", description: "Napoleon leads a brilliant campaign in Italy, defeating Austrian armies and making himself famous across Europe.", type: "major" },
    { year: 1797, eraId: 4, title: "Treaty of Campo Formio", description: "Napoleon dictates peace to Austria on his own authority, gaining territory and prestige for France.", type: "minor" },
    { year: 1798, eraId: 4, title: "Egyptian Expedition Begins", description: "Napoleon invades Egypt with 40,000 troops and a team of scientists, aiming to threaten British India.", type: "major" },
    { year: 1798, eraId: 4, title: "Battle of the Nile", description: "Nelson destroys the French fleet at Aboukir Bay, stranding Napoleon\u2019s army in Egypt.", type: "major" },
    { year: 1799, eraId: 4, title: "Rosetta Stone Discovered", description: "French soldiers discover the Rosetta Stone in Egypt, later enabling the decipherment of hieroglyphics.", type: "minor" },
    { year: 1799, eraId: 4, title: "Coup of 18 Brumaire", description: "Napoleon overthrows the Directory in a coup and becomes First Consul \u2014 the most powerful man in France.", type: "major" },

    // --- Era 5: Napoleon Rises (1799-1804) ---
    { year: 1799, eraId: 5, title: "The Consulate Established", description: "Napoleon creates a new government with himself as First Consul, holding near-dictatorial power.", type: "major" },
    { year: 1800, eraId: 5, title: "Battle of Marengo", description: "Napoleon narrowly defeats Austria in Italy, securing his grip on power.", type: "major" },
    { year: 1800, eraId: 5, title: "Infernal Machine Plot", description: "A bomb explodes near Napoleon\u2019s carriage on Rue Saint-Nicaise. He survives; dozens of bystanders die.", type: "minor" },
    { year: 1801, eraId: 5, title: "Concordat with the Pope", description: "Napoleon signs an agreement with Pope Pius VII restoring Catholicism in France under state control.", type: "major" },
    { year: 1802, eraId: 5, title: "Napoleon Becomes Consul for Life", description: "A plebiscite makes Napoleon First Consul for Life, a clear step toward monarchy.", type: "minor" },
    { year: 1802, eraId: 5, title: "Treaty of Amiens", description: "A brief peace with Britain. The only pause in 23 years of war; it lasts barely a year.", type: "minor" },
    { year: 1803, eraId: 5, title: "Louisiana Purchase", description: "Napoleon sells France\u2019s vast North American territory to the United States for $15 million to fund his wars.", type: "minor" },
    { year: 1804, eraId: 5, title: "Napoleonic Code Promulgated", description: "The Code Civil is enacted \u2014 a comprehensive legal code that standardizes French law and influences legal systems worldwide.", type: "major" },
    { year: 1804, eraId: 5, title: "Execution of the Duc d\u2019Enghien", description: "Napoleon has a Bourbon prince kidnapped and shot, shocking and alienating European monarchs.", type: "minor" },
    { year: 1804, eraId: 5, title: "Napoleon Crowned Emperor", description: "Napoleon crowns himself Emperor of the French at Notre-Dame Cathedral on December 2, with the Pope in attendance.", type: "major" },

    // --- Era 6: The Grand Empire (1804-1812) ---
    { year: 1805, eraId: 6, title: "Battle of Trafalgar", description: "Nelson destroys the French and Spanish fleets off Spain. Britain rules the seas; Napoleon cannot invade.", type: "major" },
    { year: 1805, eraId: 6, title: "Battle of Austerlitz", description: "Napoleon\u2019s masterpiece. He crushes the Russian and Austrian armies on the first anniversary of his coronation.", type: "major" },
    { year: 1806, eraId: 6, title: "End of the Holy Roman Empire", description: "Napoleon dissolves the thousand-year-old Holy Roman Empire and creates the Confederation of the Rhine.", type: "major" },
    { year: 1806, eraId: 6, title: "Continental System Declared", description: "Napoleon bans all European trade with Britain, attempting to defeat the island nation through economic warfare.", type: "minor" },
    { year: 1807, eraId: 6, title: "Treaties of Tilsit", description: "Napoleon and Tsar Alexander I divide Europe between them on a raft in the middle of the Niemen River.", type: "major" },
    { year: 1807, eraId: 6, title: "Peninsular War Begins", description: "Napoleon invades Spain and Portugal, triggering a guerrilla war that will drain France for six years.", type: "major" },
    { year: 1809, eraId: 6, title: "Battle of Wagram", description: "Napoleon defeats Austria again but at heavy cost, showing his victories are becoming harder to achieve.", type: "minor" },
    { year: 1810, eraId: 6, title: "Napoleon Marries Marie Louise", description: "Napoleon divorces Josephine and marries an Austrian archduchess to secure a dynastic heir.", type: "minor" },
    { year: 1811, eraId: 6, title: "Birth of Napoleon\u2019s Son", description: "Napoleon\u2019s son, the \u2018King of Rome,\u2019 is born, securing the dynasty \u2014 at least temporarily.", type: "minor" },
    { year: 1812, eraId: 6, title: "Napoleon Invades Russia", description: "Napoleon crosses into Russia with over 600,000 men \u2014 the largest army Europe has ever seen.", type: "major" },

    // --- Era 7: Fall, Exile, and Legacy (1812-1821) ---
    { year: 1812, eraId: 7, title: "Battle of Borodino", description: "The bloodiest single day of the Napoleonic Wars. Napoleon wins but cannot destroy the Russian army.", type: "major" },
    { year: 1812, eraId: 7, title: "Moscow Burns", description: "Napoleon enters Moscow to find it abandoned and ablaze. With no peace offer coming, he must retreat.", type: "major" },
    { year: 1812, eraId: 7, title: "Retreat from Moscow", description: "The Grande Arm\u00E9e is destroyed by winter, starvation, and Russian attacks. Fewer than 100,000 survive.", type: "major" },
    { year: 1813, eraId: 7, title: "Battle of Leipzig", description: "The \u2018Battle of the Nations\u2019 \u2014 a massive coalition defeats Napoleon in the largest battle before World War I.", type: "major" },
    { year: 1814, eraId: 7, title: "Napoleon Abdicates", description: "Facing invasion by all of Europe, Napoleon abdicates and is exiled to the island of Elba.", type: "major" },
    { year: 1814, eraId: 7, title: "Congress of Vienna Begins", description: "European powers gather to redraw the map of Europe and restore the old monarchies.", type: "minor" },
    { year: 1815, eraId: 7, title: "Napoleon Returns (The Hundred Days)", description: "Napoleon escapes Elba, lands in France, and marches to Paris as soldiers flock to his banner.", type: "major" },
    { year: 1815, eraId: 7, title: "Battle of Waterloo", description: "Napoleon is defeated by Wellington and Bl\u00FCcher near Brussels. His last bid for power ends in failure.", type: "major" },
    { year: 1815, eraId: 7, title: "Exile to St Helena", description: "Napoleon is exiled to the remote South Atlantic island of St Helena, where he will spend his final years.", type: "major" },
    { year: 1821, eraId: 7, title: "Death of Napoleon", description: "Napoleon dies on St Helena on May 5, aged 51. His legend, however, is only beginning.", type: "major" }
];
